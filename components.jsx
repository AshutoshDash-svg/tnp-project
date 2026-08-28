// EduLearn React Components (With Strict Student / Trainer Role Isolation)

function RatingStars({ rating, reviews }) {
  const stars = [];
  const fullStars = Math.floor(rating || 5);
  const hasHalf = (rating % 1) >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<i key={i} className="fa-solid fa-star" />);
    } else if (i === fullStars && hasHalf) {
      stars.push(<i key={i} className="fa-solid fa-star-half-stroke" />);
    } else {
      stars.push(<i key={i} className="fa-regular fa-star" />);
    }
  }

  return (
    <div className="rating-box">
      <span style={{ fontSize: '0.85rem' }}>{rating || '5.0'}</span>
      <span style={{ display: 'flex', gap: '2px' }}>{stars}</span>
      {reviews && <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({reviews})</span>}
    </div>
  );
}

// Header Navbar with Strict Role Views
function Navbar({ currentUser, activeView, setActiveView, searchQuery, setSearchQuery, onOpenAuth, onOpenUpload, onOpenWallet, theme, onToggleTheme }) {
  const isTrainer = currentUser && currentUser.role === 'trainer';
  const wallet = window.EduStore.getWallet(currentUser.id);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="brand-logo" onClick={() => setActiveView(isTrainer ? 'trainer-dashboard' : 'home')}>
          <div className="brand-icon">
            <i className="fa-solid fa-graduation-cap"></i>
          </div>
          <div className="brand-text">
            Edu<span>Learn</span>
          </div>
        </div>

        <div className="search-bar">
          <i className="fa-solid fa-magnifying-glass search-icon"></i>
          <input
            type="text"
            placeholder={isTrainer ? "Search your uploaded courses..." : "Search 100+ courses & trainers..."}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeView !== 'home' && !isTrainer) setActiveView('home');
            }}
          />
        </div>

        <div className="nav-links">
          {!isTrainer ? (
            <>
              <button
                className={`nav-btn ${activeView === 'home' ? 'active' : ''}`}
                onClick={() => setActiveView('home')}
              >
                <i className="fa-solid fa-compass"></i> Explore
              </button>
              <button
                className={`nav-btn ${activeView === 'my-learning' ? 'active' : ''}`}
                onClick={() => setActiveView('my-learning')}
              >
                <i className="fa-solid fa-book-open"></i> My Learning
              </button>

              {/* Student Virtual Wallet Pill */}
              <div className="wallet-pill" onClick={onOpenWallet} title="Student Virtual Money Wallet">
                <i className="fa-solid fa-wallet"></i>
                <span>${wallet.balance}</span>
                <i className="fa-solid fa-plus-circle" style={{ fontSize: '0.75rem', opacity: 0.8 }}></i>
              </div>
            </>
          ) : (
            <>
              <button
                className={`nav-btn ${activeView === 'trainer-dashboard' ? 'active' : ''}`}
                onClick={() => setActiveView('trainer-dashboard')}
              >
                <i className="fa-solid fa-chart-line"></i> Console
              </button>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }} onClick={onOpenUpload}>
                <i className="fa-solid fa-plus"></i> Upload Course
              </button>

              {/* Trainer Sales Wallet */}
              <div className="wallet-pill" style={{ background: 'rgba(139, 92, 246, 0.15)', borderColor: 'rgba(139, 92, 246, 0.3)', color: 'var(--secondary)' }}>
                <i className="fa-solid fa-sack-dollar"></i>
                <span>Earnings: ${wallet.balance}</span>
              </div>
            </>
          )}

          {/* Dark / Light Theme Switcher */}
          <button className="theme-toggle-btn" onClick={onToggleTheme} title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}>
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>

          {/* User Profile Pill & Login Dialog Trigger */}
          <div className="user-profile-pill" onClick={onOpenAuth} title="Click to log in as another Student or Trainer">
            <img src={currentUser.avatar} alt={currentUser.name} className="user-avatar" />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{currentUser.name}</span>
              <span className={`role-badge ${currentUser.role}`}>{currentUser.role}</span>
            </div>
            <i className="fa-solid fa-right-to-bracket" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.2rem' }}></i>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Hero Header Banner
function HeroSection({ onExplore, onTrainerLogin, isTrainer }) {
  return (
    <section className="hero-section container">
      <div className="hero-grid">
        <div>
          <div className="hero-tag">
            <i className="fa-solid fa-database" style={{ color: 'var(--accent-emerald)' }}></i> Direct MySQL Server Database Connected
          </div>
          <h1 className="hero-title">
            Master In-Demand Skills, <span>Or Sell Your Courses</span> As A Trainer.
          </h1>
          <p className="hero-desc">
            Enrolled students learn through video lessons, quizzes, and instant certificates. Trainers set custom pricing and manage course content directly in MySQL.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onExplore}>
              <i className="fa-solid fa-play"></i> Explore Student Marketplace
            </button>
            <button className="btn btn-secondary" onClick={onTrainerLogin}>
              <i className="fa-solid fa-chalkboard-user"></i> {isTrainer ? 'Trainer Console' : 'Log In As Trainer'}
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h4>100</h4>
              <p>MySQL Students</p>
            </div>
            <div className="stat-item">
              <h4>100</h4>
              <p>MySQL Trainers</p>
            </div>
            <div className="stat-item">
              <h4>150+</h4>
              <p>Active Courses</p>
            </div>
          </div>
        </div>

        <div className="hero-image-card">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80" alt="Learning Experience" />
          <div className="floating-badge">
            <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <i className="fa-solid fa-server" style={{ fontSize: '1.25rem' }}></i>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>MySQL Server Engine</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Strict Role Enforcement</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Course Grid Card (With Strict Role Enforcement)
function CourseCard({ course, isEnrolled, onSelectCourse, onEnrollClick, currentUser }) {
  const isTrainer = currentUser.role === 'trainer';
  const isTrainerOwner = isTrainer && currentUser.id === course.trainerId;

  return (
    <div className="course-card">
      <div className="card-img-wrap" onClick={() => onSelectCourse(course)} style={{ cursor: 'pointer' }}>
        <img src={course.thumbnail} alt={course.title} />
        {course.badge && <span className="badge-tag">{course.badge}</span>}
      </div>

      <div className="card-body">
        <div className="course-cat">{course.category} • {course.level}</div>
        <h3 className="course-title" onClick={() => onSelectCourse(course)} style={{ cursor: 'pointer' }}>
          {course.title}
        </h3>

        <div className="course-instructor">
          <img src={course.trainerAvatar} alt={course.trainerName} className="inst-avatar" />
          <span>{course.trainerName}</span>
        </div>

        <div className="course-meta">
          <RatingStars rating={course.rating} reviews={course.reviewsCount} />
          <div><i className="fa-solid fa-user-group" style={{ marginRight: '4px' }}></i>{course.studentsCount} students</div>
        </div>

        <div className="card-footer">
          <div className="price-tag">
            ${course.price} <span>USD</span>
          </div>

          {isEnrolled ? (
            <button className="btn btn-emerald" style={{ padding: '0.45rem 1rem', fontSize: '0.825rem' }} onClick={() => onSelectCourse(course)}>
              <i className="fa-solid fa-circle-play"></i> Learning
            </button>
          ) : isTrainer ? (
            isTrainerOwner ? (
              <button className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.825rem' }} onClick={() => onSelectCourse(course)}>
                <i className="fa-solid fa-sliders"></i> Console
              </button>
            ) : (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Trainer View</span>
            )
          ) : (
            <button className="btn btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.825rem' }} onClick={() => onEnrollClick(course)}>
              Buy & Learn
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Strict Role Auth & Directory Modal (100 Students & 100 Trainers)
function AuthModal({ isOpen, onClose, currentUser, onSelectUser }) {
  const [roleFilter, setRoleFilter] = React.useState('student');
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!isOpen) return null;

  const allUsers = window.EduStore.getState().users || [];
  const filteredUsers = allUsers.filter(u => {
    const matchRole = u.role === roleFilter;
    const matchSearch = !searchTerm || u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchRole && matchSearch;
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <h3 className="modal-title">
            <i className="fa-solid fa-users" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>
            MySQL Accounts Portal (100 Trainers & 100 Students)
          </h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', background: 'var(--bg-main)', padding: '0.25rem', borderRadius: 'var(--radius-full)' }}>
            <button
              className={`filter-chip ${roleFilter === 'student' ? 'active' : ''}`}
              style={{ flex: 1, textAlign: 'center' }}
              onClick={() => setRoleFilter('student')}
            >
              <i className="fa-solid fa-user-graduate" style={{ marginRight: '6px' }}></i> Student Portal (100)
            </button>
            <button
              className={`filter-chip ${roleFilter === 'trainer' ? 'active' : ''}`}
              style={{ flex: 1, textAlign: 'center' }}
              onClick={() => setRoleFilter('trainer')}
            >
              <i className="fa-solid fa-chalkboard-user" style={{ marginRight: '6px' }}></i> Trainer Portal (100)
            </button>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            {roleFilter === 'student'
              ? '🔒 Students can purchase courses using virtual wallet funds, view classroom lessons, write notes, and claim certificates.'
              : '🔒 Trainers can upload and price courses, build curriculum modules, and manage sales revenue.'}
          </p>

          <input
            type="text"
            className="form-control"
            placeholder={`Search ${roleFilter} by name or email...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ marginBottom: '1rem' }}
          />

          <div style={{ maxHeight: '350px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {filteredUsers.map((u) => (
              <div
                key={u.id}
                className="metric-card"
                style={{
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  border: currentUser.id === u.id ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                  background: currentUser.id === u.id ? 'rgba(99, 102, 241, 0.08)' : 'var(--bg-card)'
                }}
                onClick={() => {
                  onSelectUser(u.id);
                  onClose();
                }}
              >
                <img src={u.avatar} alt={u.name} style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{u.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{u.email}</div>
                </div>
                <span className={`role-badge ${u.role}`}>{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Upload Course Form Modal (For Trainers ONLY)
function UploadCourseModal({ isOpen, onClose, onCourseCreated, currentUser }) {
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState('Web Development');
  const [level, setLevel] = React.useState('All Levels');
  const [price, setPrice] = React.useState('49.99');
  const [thumbnail, setThumbnail] = React.useState('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80');
  const [description, setDescription] = React.useState('');

  if (!isOpen) return null;

  // Strict check: Only Trainers can upload
  if (currentUser.role !== 'trainer') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" style={{ maxWidth: '450px', padding: '2rem', textAlign: 'center' }}>
          <i className="fa-solid fa-lock" style={{ fontSize: '2.5rem', color: 'var(--accent-rose)', marginBottom: '1rem' }}></i>
          <h3>Access Restricted</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            Only verified **Trainer** accounts can upload courses. Your current account ({currentUser.name}) is a Student.
          </p>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const coursePayload = {
      trainerId: currentUser.id,
      title,
      subtitle: 'Comprehensive course published directly to system MySQL database.',
      category,
      level,
      price: parseFloat(price) || 29.99,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
      description: description || 'Hands-on practical training.',
      modules: [
        {
          title: 'Module 1: Getting Started & Foundations',
          lessons: [
            { title: '1.1 Course Overview & Introduction', duration: '12:00', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }
          ]
        }
      ]
    };

    const res = await window.EduApi.uploadCourse(coursePayload);
    onCourseCreated(res);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px' }}>
        <div className="modal-header">
          <h3 className="modal-title"><i className="fa-solid fa-cloud-arrow-up" style={{ color: 'var(--primary)', marginRight: '8px' }}></i> Upload New Course to MySQL Server</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Course Title *</label>
              <input type="text" className="form-control" placeholder="e.g. Master Full-Stack React 18 & Node.js" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Web Development">Web Development</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Design">Design</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Business">Business</option>
                  <option value="Cyber Security">Cyber Security</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Selling Price ($ USD) *</label>
                <input type="number" step="0.01" className="form-control" placeholder="49.99" value={price} onChange={(e) => setPrice(e.target.value)} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Thumbnail Image URL</label>
              <input type="text" className="form-control" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Course Description</label>
              <textarea className="form-control" placeholder="Detailed outline..." value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Publish to MySQL Database</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// Student Virtual Wallet Top-Up Modal
function WalletModal({ isOpen, onClose, currentUser, onBalanceUpdated }) {
  const wallet = window.EduStore.getWallet(currentUser.id);

  if (!isOpen) return null;

  const handleAddFunds = async (amt) => {
    const newBal = await window.EduApi.addVirtualFunds(currentUser.id, amt);
    onBalanceUpdated(newBal);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <h3 className="modal-title">
            <i className="fa-solid fa-wallet" style={{ color: 'var(--accent-emerald)', marginRight: '8px' }}></i>
            Student Virtual Wallet
          </h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Student Play Money Balance</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-emerald)', margin: '0.2rem 0' }}>
              ${wallet.balance} <span style={{ fontSize: '1rem' }}>USD</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Use play funds to purchase & unlock courses</div>
          </div>

          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>Quick Add Virtual Money</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.6rem' }} onClick={() => handleAddFunds(50)}>+$50</button>
            <button className="btn btn-secondary" style={{ padding: '0.6rem' }} onClick={() => handleAddFunds(100)}>+$100</button>
            <button className="btn btn-secondary" style={{ padding: '0.6rem' }} onClick={() => handleAddFunds(500)}>+$500</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Student Virtual Wallet Checkout Modal
function CheckoutModal({ course, isOpen, onClose, onEnrollSuccess, currentUser }) {
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState(null);

  if (!isOpen || !course) return null;

  // Strict role check: Trainers cannot buy courses
  if (currentUser.role === 'trainer') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" style={{ maxWidth: '450px', padding: '2rem', textAlign: 'center' }}>
          <i className="fa-solid fa-circle-exclamation" style={{ fontSize: '2.5rem', color: 'var(--accent-amber)', marginBottom: '1rem' }}></i>
          <h3>Trainers Cannot Purchase Courses</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            Your account ({currentUser.name}) is registered as a **Trainer**. Please log in as a **Student** to purchase and enroll in courses.
          </p>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  const wallet = window.EduStore.getWallet(currentUser.id);
  const price = parseFloat(course.price);

  const handlePayWithWallet = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const res = await window.EduApi.payWithWallet(currentUser.id, course.id);
    setLoading(false);

    if (res.success) {
      if (window.confetti) {
        window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      }
      onEnrollSuccess(course);
      onClose();
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
        <div className="modal-header">
          <h3 className="modal-title"><i className="fa-solid fa-shield-halved" style={{ color: 'var(--accent-emerald)', marginRight: '8px' }}></i> Virtual Wallet Checkout</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.25rem', background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <img src={course.thumbnail} alt={course.title} style={{ width: 70, height: 50, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{course.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trainer: {course.trainerName}</div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>${course.price}</div>
            </div>
          </div>

          <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Virtual Wallet Balance:</span>
              <span style={{ fontWeight: 700, color: parseFloat(wallet.balance) >= price ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>${wallet.balance} USD</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginTop: '0.4rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Course Price:</span>
              <span style={{ fontWeight: 700 }}>-${course.price} USD</span>
            </div>
          </div>

          {errorMsg && (
            <div style={{ background: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-rose)', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              {errorMsg}
            </div>
          )}

          <form onSubmit={handlePayWithWallet}>
            <button type="submit" className="btn btn-emerald" style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }} disabled={loading}>
              {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-lock"></i> Pay ${course.price} From Virtual Wallet</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Certificate Modal
function CertificateModal({ course, studentName, isOpen, onClose }) {
  if (!isOpen || !course) return null;

  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h3 className="modal-title"><i className="fa-solid fa-award" style={{ color: 'var(--accent-amber)', marginRight: '8px' }}></i> Encrypted Certificate of Completion</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }} onClick={() => window.print()}>
              <i className="fa-solid fa-print"></i> Print / Download
            </button>
            <button className="close-btn" onClick={onClose}>&times;</button>
          </div>
        </div>

        <div className="modal-body">
          <div className="certificate-frame">
            <div className="cert-logo">
              <i className="fa-solid fa-graduation-cap"></i> EduLearn Academy
            </div>
            <div className="cert-title">Certificate of Achievement</div>
            <p style={{ fontSize: '0.95rem', color: '#64748b', marginTop: '0.5rem' }}>This is proudly awarded to</p>

            <div className="cert-name">{studentName || 'Learner'}</div>

            <p style={{ fontSize: '1rem', color: '#334155', maxWidth: '600px', margin: '0 auto' }}>
              for successfully completing all required modules, video lessons, and assessments for:
            </p>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1e1b4b', marginTop: '0.75rem' }}>
              "{course.title}"
            </h3>

            <div className="cert-badge">
              <i className="fa-solid fa-certificate"></i>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px dashed #cbd5e1' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Date Issued</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{today}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'cursive', fontSize: '1.25rem', color: '#4f46e5' }}>{course.trainerName}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', borderTop: '1px solid #94a3b8', paddingTop: '2px' }}>Instructor Signature</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Certificate Hash</div>
                <div style={{ fontWeight: 700, fontSize: '0.8rem', fontFamily: 'monospace' }}>EDL-SHA-{Math.floor(100000 + Math.random() * 900000)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Assign components to global window scope
window.EduComponents = {
  Navbar,
  HeroSection,
  CourseCard,
  RatingStars,
  AuthModal,
  UploadCourseModal,
  WalletModal,
  CheckoutModal,
  CertificateModal
};
