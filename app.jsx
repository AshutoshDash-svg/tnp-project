// EduLearn Main Application Controller (With Virtual Wallet & Theme Engine)
function App() {
  const [currentUser, setCurrentUser] = React.useState(window.EduStore.getCurrentUser());
  const [courses, setCourses] = React.useState(window.EduStore.getCourses());
  const [theme, setTheme] = React.useState(window.EduStore.getTheme());
  const [activeView, setActiveView] = React.useState('home'); // home | trainer-dashboard | my-learning | classroom
  const [selectedCourse, setSelectedCourse] = React.useState(null);
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  // Modals
  const [isAuthOpen, setIsAuthOpen] = React.useState(false);
  const [isUploadOpen, setIsUploadOpen] = React.useState(false);
  const [isWalletOpen, setIsWalletOpen] = React.useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [isCertOpen, setIsCertOpen] = React.useState(false);
  const [checkoutCourse, setCheckoutCourse] = React.useState(null);

  // Toast notifications
  const [toastMessage, setToastMessage] = React.useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Sync theme attribute on load & change
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Re-sync with store updates
  React.useEffect(() => {
    const handleStoreUpdate = () => {
      setCourses(window.EduStore.getCourses());
    };
    const handleUserChange = () => {
      setCurrentUser(window.EduStore.getCurrentUser());
    };
    const handleThemeChange = () => {
      setTheme(window.EduStore.getTheme());
    };

    window.addEventListener('edulearn_store_updated', handleStoreUpdate);
    window.addEventListener('edulearn_user_changed', handleUserChange);
    window.addEventListener('edulearn_theme_changed', handleThemeChange);

    return () => {
      window.removeEventListener('edulearn_store_updated', handleStoreUpdate);
      window.removeEventListener('edulearn_user_changed', handleUserChange);
      window.removeEventListener('edulearn_theme_changed', handleThemeChange);
    };
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    window.EduStore.setTheme(nextTheme);
    setTheme(nextTheme);
    showToast(`Switched to ${nextTheme.toUpperCase()} Mode`);
  };

  const handleSelectUser = (userId) => {
    window.EduStore.setCurrentUser(userId);
    const updatedUser = window.EduStore.getCurrentUser();
    setCurrentUser(updatedUser);
    showToast(`Switched profile to ${updatedUser.name} (${updatedUser.role})`);
    if (updatedUser.role === 'trainer') {
      setActiveView('trainer-dashboard');
    } else {
      setActiveView('home');
    }
  };

  // Filter courses
  const filteredCourses = React.useMemo(() => {
    return courses.filter((c) => {
      const matchCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchQuery = !searchQuery ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.trainerName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [courses, selectedCategory, searchQuery]);

  const studentEnrollments = window.EduStore.getEnrollments(currentUser.id);
  const trainerStats = window.EduStore.getTrainerStats(currentUser.id);

  const isEnrolled = (courseId) => {
    return studentEnrollments.some((e) => e.courseId === courseId);
  };

  const handleEnrollClick = (course) => {
    if (isEnrolled(course.id)) {
      setSelectedCourse(course);
      setActiveView('classroom');
      return;
    }
    setCheckoutCourse(course);
    setIsCheckoutOpen(true);
  };

  const handleEnrollSuccess = (course) => {
    showToast(`🎉 Enrolled successfully in "${course.title}"! Paid with Virtual Wallet.`);
    setSelectedCourse(course);
    setActiveView('classroom');
  };

  const categories = ['All', 'Web Development', 'Artificial Intelligence', 'Design', 'Data Science', 'Business', 'Cyber Security', 'Cloud Computing'];

  const { Navbar, HeroSection, CourseCard, AuthModal, UploadCourseModal, WalletModal, CheckoutModal, CertificateModal } = window.EduComponents;
  const CoursePlayerComponent = window.CoursePlayer;

  return (
    <div>
      <Navbar
        currentUser={currentUser}
        activeView={activeView}
        setActiveView={setActiveView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenWallet={() => setIsWalletOpen(true)}
      />

      {/* VIEW 1: HOME MARKETPLACE */}
      {activeView === 'home' && (
        <main>
          <HeroSection
            onExplore={() => {
              const el = document.getElementById('explore-courses');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onBecomeTrainer={() => {
              if (currentUser.role === 'trainer') {
                setActiveView('trainer-dashboard');
              } else {
                setIsAuthOpen(true);
              }
            }}
            isTrainer={currentUser.role === 'trainer'}
          />

          <div id="explore-courses" className="container" style={{ paddingBottom: '4rem' }}>
            <div className="section-header">
              <h2 className="section-title">Explore Verified Courses</h2>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Showing {filteredCourses.length} courses
              </div>
            </div>

            {/* Category Filter Chips */}
            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Courses Grid */}
            {filteredCourses.length > 0 ? (
              <div className="courses-grid">
                {filteredCourses.map((c) => (
                  <CourseCard
                    key={c.id}
                    course={c}
                    currentUser={currentUser}
                    isEnrolled={isEnrolled(c.id)}
                    onSelectCourse={(course) => {
                      if (isEnrolled(course.id)) {
                        setSelectedCourse(course);
                        setActiveView('classroom');
                      } else {
                        setSelectedCourse(course);
                        setCheckoutCourse(course);
                        setIsCheckoutOpen(true);
                      }
                    }}
                    onEnrollClick={handleEnrollClick}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
                <i className="fa-solid fa-folder-open" style={{ fontSize: '2.5rem', color: 'var(--text-muted)', marginBottom: '1rem' }}></i>
                <h3>No courses found matching your criteria</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                  Try adjusting your search query or selecting another category.
                </p>
              </div>
            )}
          </div>
        </main>
      )}

      {/* VIEW 2: TRAINER DASHBOARD */}
      {activeView === 'trainer-dashboard' && (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
          <div className="dashboard-header">
            <div>
              <span className="role-badge trainer" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>Trainer Console</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Welcome back, {currentUser.name}!</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                Upload courses, set prices, and monitor sales credited to your virtual wallet.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-emerald" onClick={() => setIsWalletOpen(true)}>
                <i className="fa-solid fa-wallet"></i> Wallet: ${trainerStats.walletBalance}
              </button>
              <button className="btn btn-primary" onClick={() => setIsUploadOpen(true)}>
                <i className="fa-solid fa-plus"></i> Upload Course
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon emerald">
                <i className="fa-solid fa-dollar-sign"></i>
              </div>
              <div>
                <div className="metric-val">${trainerStats.totalRevenue}</div>
                <div className="metric-lbl">Total Sales Earned</div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon purple">
                <i className="fa-solid fa-book"></i>
              </div>
              <div>
                <div className="metric-val">{trainerStats.coursesCount}</div>
                <div className="metric-lbl">Uploaded Courses</div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon cyan">
                <i className="fa-solid fa-users"></i>
              </div>
              <div>
                <div className="metric-val">{trainerStats.totalStudents}</div>
                <div className="metric-lbl">Enrolled Students</div>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon amber">
                <i className="fa-solid fa-star"></i>
              </div>
              <div>
                <div className="metric-val">{trainerStats.averageRating} / 5.0</div>
                <div className="metric-lbl">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Trainer Uploaded Courses Section */}
          <div className="section-header">
            <h2 className="section-title">Your Uploaded Courses</h2>
          </div>

          {trainerStats.courses.length > 0 ? (
            <div className="courses-grid">
              {trainerStats.courses.map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  currentUser={currentUser}
                  isEnrolled={false}
                  onSelectCourse={(course) => {
                    setSelectedCourse(course);
                    setActiveView('classroom');
                  }}
                  onEnrollClick={handleEnrollClick}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
              <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem' }}></i>
              <h3>You haven't uploaded any courses yet</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.4rem', marginBottom: '1.5rem' }}>
                Start teaching today! Upload your course video lessons and specify your selling price.
              </p>
              <button className="btn btn-primary" onClick={() => setIsUploadOpen(true)}>
                <i className="fa-solid fa-plus"></i> Upload Your First Course
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: STUDENT MY LEARNING */}
      {activeView === 'my-learning' && (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
          <div className="section-header">
            <div>
              <span className="role-badge student" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>Student Learning</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>My Enrolled Courses</h1>
            </div>
          </div>

          {studentEnrollments.length > 0 ? (
            <div className="courses-grid">
              {studentEnrollments.map((en) => {
                const c = courses.find((course) => course.id === en.courseId);
                if (!c) return null;
                return (
                  <CourseCard
                    key={c.id}
                    course={c}
                    currentUser={currentUser}
                    isEnrolled={true}
                    onSelectCourse={(course) => {
                      setSelectedCourse(course);
                      setActiveView('classroom');
                    }}
                    onEnrollClick={handleEnrollClick}
                  />
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
              <i className="fa-solid fa-graduation-cap" style={{ fontSize: '2.5rem', color: 'var(--accent-cyan)', marginBottom: '1rem' }}></i>
              <h3>No enrolled courses yet</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.4rem', marginBottom: '1.5rem' }}>
                Browse our marketplace to find courses in Web Dev, AI, Design & Business.
              </p>
              <button className="btn btn-primary" onClick={() => setActiveView('home')}>
                <i className="fa-solid fa-compass"></i> Explore Marketplace
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 4: INTERACTIVE CLASSROOM PLAYER */}
      {activeView === 'classroom' && selectedCourse && (
        <CoursePlayerComponent
          course={selectedCourse}
          enrollment={studentEnrollments.find((e) => e.courseId === selectedCourse.id)}
          onBack={() => setActiveView('home')}
          onOpenCertificate={() => setIsCertOpen(true)}
        />
      )}

      {/* MODALS */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onSelectUser={handleSelectUser}
      />

      <UploadCourseModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onCourseCreated={(newCourse) => {
          showToast(`🚀 Course "${newCourse.title}" published at $${newCourse.price}!`);
          setActiveView('trainer-dashboard');
        }}
      />

      <WalletModal
        isOpen={isWalletOpen}
        currentUser={currentUser}
        onClose={() => setIsWalletOpen(false)}
        onBalanceUpdated={(newBal) => {
          showToast(`💵 Virtual Wallet updated: $${newBal} USD`);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        course={checkoutCourse}
        onClose={() => setIsCheckoutOpen(false)}
        onEnrollSuccess={handleEnrollSuccess}
      />

      <CertificateModal
        isOpen={isCertOpen}
        course={selectedCourse}
        studentName={currentUser.name}
        onClose={() => setIsCertOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <i className="fa-solid fa-circle-check" style={{ color: 'var(--accent-emerald)', fontSize: '1.1rem' }}></i>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Render React App to DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
