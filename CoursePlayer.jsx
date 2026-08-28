// EduLearn Interactive Course Classroom Player Component
(function () {
  function CoursePlayer({ course, enrollment, onBack, onOpenCertificate }) {
    const [activeLesson, setActiveLesson] = React.useState(null);
    const [activeTab, setActiveTab] = React.useState('overview'); // overview | notes | quiz
    const [noteText, setNoteText] = React.useState('');
    const [selectedQuizAnswers, setSelectedQuizAnswers] = React.useState({});
    const [quizSubmitted, setQuizSubmitted] = React.useState(false);
    const [quizScore, setQuizScore] = React.useState(null);

    // Flatten lessons to get total count
    const allLessons = React.useMemo(() => {
      if (!course || !course.modules) return [];
      return course.modules.flatMap(m => m.lessons);
    }, [course]);

    // Set initial active lesson
    React.useEffect(() => {
      if (allLessons.length > 0 && !activeLesson) {
        setActiveLesson(allLessons[0]);
      }
    }, [allLessons]);

    // Load lesson notes whenever active lesson changes
    React.useEffect(() => {
      if (activeLesson && enrollment && enrollment.notes) {
        setNoteText(enrollment.notes[activeLesson.id] || '');
      } else {
        setNoteText('');
      }
    }, [activeLesson, enrollment]);

    if (!course || !activeLesson) {
      return (
        <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
          <h2>Loading Course Classroom...</h2>
        </div>
      );
    }

    // Calculate completion progress
    const completedCount = enrollment ? (enrollment.completedLessons || []).length : 0;
    const progressPercent = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;
    const isLessonCompleted = (lId) => (enrollment?.completedLessons || []).includes(lId);

    const handleToggleComplete = (lId) => {
      window.EduStore.toggleLessonComplete(course.id, lId);
    };

    const handleSaveNote = () => {
      window.EduStore.saveLessonNote(course.id, activeLesson.id, noteText);
    };

    // Current module & quiz logic
    const currentModule = course.modules.find(m => m.lessons.some(l => l.id === activeLesson.id));
    const currentQuiz = currentModule ? currentModule.quiz : null;

    const handleQuizSubmit = (e) => {
      e.preventDefault();
      if (!currentQuiz) return;

      let correct = 0;
      currentQuiz.questions.forEach((q, qIdx) => {
        if (selectedQuizAnswers[qIdx] === q.answerIndex) {
          correct++;
        }
      });

      const percent = Math.round((correct / currentQuiz.questions.length) * 100);
      setQuizScore(percent);
      setQuizSubmitted(true);
      window.EduStore.saveQuizResult(course.id, currentQuiz.id, percent);
    };

    return (
      <div className="container" style={{ paddingTop: '1.25rem', paddingBottom: '3rem' }}>
        {/* Classroom Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }} onClick={onBack}>
              <i className="fa-solid fa-arrow-left"></i> Exit Classroom
            </button>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{course.title}</h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lesson: {activeLesson.title}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ textAlign: 'right', minWidth: '140px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-light)' }}>
                {progressPercent}% Completed
              </div>
              <div className="progress-bar-wrap" style={{ width: '140px', height: '6px' }}>
                <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>

            {progressPercent >= 100 ? (
              <button className="btn btn-emerald" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }} onClick={onOpenCertificate}>
                <i className="fa-solid fa-trophy"></i> Claim Certificate
              </button>
            ) : (
              <button className="btn btn-secondary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem', opacity: 0.7 }} onClick={onOpenCertificate}>
                <i className="fa-solid fa-certificate"></i> Preview Certificate
              </button>
            )}
          </div>
        </div>

        {/* Classroom Main Grid */}
        <div className="classroom-container">
          {/* Left Column: Video & Tabs */}
          <div>
            <div className="video-player-wrap">
              <video key={activeLesson.videoUrl} controls autoPlay src={activeLesson.videoUrl}>
                Your browser does not support video playback.
              </video>
            </div>

            {/* Video Action Toolbar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{activeLesson.title}</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Duration: {activeLesson.duration}</span>
              </div>

              <button
                className={`btn ${isLessonCompleted(activeLesson.id) ? 'btn-emerald' : 'btn-secondary'}`}
                style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                onClick={() => handleToggleComplete(activeLesson.id)}
              >
                <i className={`fa-solid ${isLessonCompleted(activeLesson.id) ? 'fa-circle-check' : 'fa-circle'}`}></i>
                {isLessonCompleted(activeLesson.id) ? ' Completed' : ' Mark as Complete'}
              </button>
            </div>

            {/* Content Tabs */}
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                <button
                  className={`filter-chip ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <i className="fa-solid fa-circle-info"></i> Overview
                </button>
                <button
                  className={`filter-chip ${activeTab === 'notes' ? 'active' : ''}`}
                  onClick={() => setActiveTab('notes')}
                >
                  <i className="fa-solid fa-pen-to-square"></i> My Notes
                </button>
                {currentQuiz && (
                  <button
                    className={`filter-chip ${activeTab === 'quiz' ? 'active' : ''}`}
                    onClick={() => setActiveTab('quiz')}
                  >
                    <i className="fa-solid fa-list-check"></i> Module Quiz
                  </button>
                )}
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div style={{ paddingTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>What You Will Learn</h4>
                  <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {(course.whatYouWillLearn || ['Master core principles and practical skills']).map((item, idx) => (
                      <li key={idx} style={{ marginBottom: '0.4rem' }}>{item}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {course.description}
                  </div>
                </div>
              )}

              {/* Tab 2: Notes */}
              {activeTab === 'notes' && (
                <div style={{ paddingTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Personal Notes for this Lesson</h4>
                  <textarea
                    className="form-control"
                    placeholder="Type key insights, questions, or code snippets here..."
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    style={{ minHeight: '130px', marginBottom: '0.75rem' }}
                  />
                  <button className="btn btn-primary" style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }} onClick={handleSaveNote}>
                    <i className="fa-solid fa-floppy-disk"></i> Save Notes
                  </button>
                </div>
              )}

              {/* Tab 3: Module Quiz */}
              {activeTab === 'quiz' && currentQuiz && (
                <div style={{ paddingTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>{currentQuiz.title}</h4>

                  {quizSubmitted ? (
                    <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                      <h3 style={{ fontSize: '1.25rem', color: quizScore >= 70 ? 'var(--accent-emerald)' : 'var(--accent-amber)', marginBottom: '0.5rem' }}>
                        Your Score: {quizScore}%
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {quizScore >= 70 ? ' Great job! You passed this module assessment.' : ' Review the video lessons and try again.'}
                      </p>
                      <button className="btn btn-secondary" style={{ marginTop: '1rem', padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={() => { setQuizSubmitted(false); setSelectedQuizAnswers({}); }}>
                        Retake Quiz
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleQuizSubmit}>
                      {currentQuiz.questions.map((q, qIdx) => (
                        <div key={qIdx} style={{ marginBottom: '1.25rem', background: 'var(--bg-card)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                          <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                            {qIdx + 1}. {q.question}
                          </p>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {q.options.map((opt, oIdx) => (
                              <label key={oIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                                <input
                                  type="radio"
                                  name={`q_${qIdx}`}
                                  checked={selectedQuizAnswers[qIdx] === oIdx}
                                  onChange={() => setSelectedQuizAnswers({ ...selectedQuizAnswers, [qIdx]: oIdx })}
                                  required
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                      <button type="submit" className="btn btn-emerald" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
                        Submit Quiz Answers
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Syllabus Navigation Sidebar */}
          <div className="classroom-sidebar">
            <div className="sidebar-header">
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Course Content</h3>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {completedCount} of {allLessons.length} lessons completed
              </div>
            </div>

            <div className="syllabus-accordion">
              {course.modules.map((m, mIdx) => (
                <div key={m.id || mIdx}>
                  <div className="mod-header">{m.title}</div>
                  {m.lessons.map((les) => {
                    const active = activeLesson.id === les.id;
                    const done = isLessonCompleted(les.id);
                    return (
                      <div
                        key={les.id}
                        className={`lesson-item ${active ? 'active' : ''}`}
                        onClick={() => setActiveLesson(les)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <i className="fa-solid fa-circle-play" style={{ color: active ? 'var(--primary-light)' : 'var(--text-muted)' }}></i>
                          <span>{les.title}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{les.duration}</span>
                          <div className={`lesson-check ${done ? 'completed' : ''}`}>
                            {done && <i className="fa-solid fa-check"></i>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  window.CoursePlayer = CoursePlayer;
})();
