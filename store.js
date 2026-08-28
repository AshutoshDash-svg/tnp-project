// EduLearn Central Encrypted Store with Virtual Money Wallet & Theme Preference
(function () {
  const STORAGE_KEY = 'edulearn_app_state_v2_100';
  const THEME_KEY = 'edulearn_theme_mode';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.error('Failed to load state from localStorage', e);
    }
    // Default to the 100 dataset
    const seed = window.EDULEARN_DATASET_100 || window.EDULEARN_SEED;
    saveState(seed);
    return seed;
  }

  function saveState(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new Event('edulearn_store_updated'));
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }

  window.EduStore = {
    getState: loadState,
    saveState: saveState,

    // Theme Management (Dark / Light)
    getTheme() {
      return localStorage.getItem(THEME_KEY) || 'dark';
    },

    setTheme(mode) {
      localStorage.setItem(THEME_KEY, mode);
      document.documentElement.setAttribute('data-theme', mode);
      window.dispatchEvent(new Event('edulearn_theme_changed'));
    },

    // Current active user helper
    getCurrentUser() {
      const state = loadState();
      const activeUserId = localStorage.getItem('edulearn_active_user_id') || 'u_trainer_1';
      let user = state.users.find(u => u.id === activeUserId);
      if (!user) {
        user = state.users[0];
      }
      return user;
    },

    setCurrentUser(userId) {
      localStorage.setItem('edulearn_active_user_id', userId);
      window.dispatchEvent(new Event('edulearn_user_changed'));
    },

    // User management
    registerUser(newUser) {
      const state = loadState();
      const userId = 'u_' + Date.now();
      const createdUser = {
        id: userId,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
        passwordHash: window.EduCrypto ? window.EduCrypto.hashPassword('default123') : 'hash_123',
        encryptedPii: window.EduCrypto ? window.EduCrypto.encrypt({ phone: '+1-555-999-000', created: new Date().toISOString() }) : '',
        ...newUser
      };
      state.users.push(createdUser);

      // Create Initial Virtual Wallet
      state.wallets.push({
        id: 'wall_' + userId,
        userId: userId,
        balance: createdUser.role === 'student' ? '500.00' : '0.00',
        currency: 'USD'
      });

      saveState(state);
      this.setCurrentUser(createdUser.id);
      return createdUser;
    },

    // Virtual Money Wallet Operations
    getWallet(userId) {
      const state = loadState();
      const uId = userId || this.getCurrentUser().id;
      let wallet = state.wallets.find(w => w.userId === uId);
      if (!wallet) {
        wallet = { id: 'wall_' + uId, userId: uId, balance: '500.00', currency: 'USD' };
        state.wallets.push(wallet);
        saveState(state);
      }
      return wallet;
    },

    addVirtualFunds(userId, amount) {
      const state = loadState();
      const uId = userId || this.getCurrentUser().id;
      let wallet = state.wallets.find(w => w.userId === uId);
      if (wallet) {
        const newBal = (parseFloat(wallet.balance) + parseFloat(amount)).toFixed(2);
        wallet.balance = newBal;
        saveState(state);
        return newBal;
      }
      return '0.00';
    },

    // Course management
    getCourses() {
      return loadState().courses || [];
    },

    getCourseById(courseId) {
      return this.getCourses().find(c => c.id === courseId);
    },

    addCourse(courseData) {
      const state = loadState();
      const currentUser = this.getCurrentUser();

      const newCourse = {
        id: 'course_' + Date.now(),
        trainerId: currentUser.id,
        trainerName: currentUser.name,
        trainerAvatar: currentUser.avatar,
        rating: 5.0,
        reviewsCount: 1,
        studentsCount: 0,
        badge: 'New',
        updatedAt: new Date().toISOString().split('T')[0],
        requirements: courseData.requirements || ['Basic computer literacy'],
        whatYouWillLearn: courseData.whatYouWillLearn || ['Comprehensive practical knowledge'],
        ...courseData
      };

      state.courses.unshift(newCourse);
      saveState(state);
      return newCourse;
    },

    // Enrollment & Fake Money Checkout
    getEnrollments(studentId) {
      const state = loadState();
      const sId = studentId || this.getCurrentUser().id;
      return state.enrollments.filter(e => e.studentId === sId);
    },

    isEnrolled(courseId, studentId) {
      const enrollments = this.getEnrollments(studentId);
      return enrollments.some(e => e.courseId === courseId);
    },

    enrollCourseWithWallet(courseId) {
      const state = loadState();
      const student = this.getCurrentUser();

      if (this.isEnrolled(courseId, student.id)) {
        return { success: true, message: 'Already enrolled' };
      }

      const course = state.courses.find(c => c.id === courseId);
      if (!course) return { success: false, message: 'Course not found' };

      // Check student virtual wallet balance
      let studentWallet = state.wallets.find(w => w.userId === student.id);
      if (!studentWallet) {
        studentWallet = { id: 'wall_' + student.id, userId: student.id, balance: '500.00', currency: 'USD' };
        state.wallets.push(studentWallet);
      }

      const price = parseFloat(course.price);
      const currentBal = parseFloat(studentWallet.balance);

      if (currentBal < price) {
        return { success: false, message: `Insufficient Virtual Balance ($${currentBal.toFixed(2)} available. Required: $${price})` };
      }

      // Deduct from student wallet
      studentWallet.balance = (currentBal - price).toFixed(2);

      // Credit to trainer wallet
      let trainerWallet = state.wallets.find(w => w.userId === course.trainerId);
      if (!trainerWallet) {
        trainerWallet = { id: 'wall_' + course.trainerId, userId: course.trainerId, balance: '0.00', currency: 'USD' };
        state.wallets.push(trainerWallet);
      }
      trainerWallet.balance = (parseFloat(trainerWallet.balance) + price).toFixed(2);

      // Increment course student count
      course.studentsCount = (course.studentsCount || 0) + 1;

      // Add enrollment
      const enrollment = {
        id: 'en_' + Date.now(),
        studentId: student.id,
        courseId: courseId,
        enrolledAt: new Date().toISOString().split('T')[0],
        completedLessons: [],
        notes: {},
        quizScores: {}
      };
      state.enrollments.push(enrollment);

      // Record Encrypted Transaction
      const txnSig = window.EduCrypto ? window.EduCrypto.generateTxnHash(student.id, courseId, price) : 'TXN_' + Date.now();
      const purchase = {
        id: 'tx_' + Math.floor(100000 + Math.random() * 900000),
        studentId: student.id,
        trainerId: course.trainerId,
        courseId: courseId,
        amount: price,
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'EduLearn Virtual Wallet',
        encryptedHash: txnSig,
        status: 'Success'
      };
      state.purchases.push(purchase);

      saveState(state);
      return { success: true, enrollment, purchase, newBalance: studentWallet.balance };
    },

    toggleLessonComplete(courseId, lessonId) {
      const state = loadState();
      const studentId = this.getCurrentUser().id;
      const enrollment = state.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);

      if (enrollment) {
        if (!enrollment.completedLessons) enrollment.completedLessons = [];
        const index = enrollment.completedLessons.indexOf(lessonId);
        if (index > -1) {
          enrollment.completedLessons.splice(index, 1);
        } else {
          enrollment.completedLessons.push(lessonId);
        }
        saveState(state);
      }
    },

    saveLessonNote(courseId, lessonId, noteText) {
      const state = loadState();
      const studentId = this.getCurrentUser().id;
      const enrollment = state.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);

      if (enrollment) {
        if (!enrollment.notes) enrollment.notes = {};
        enrollment.notes[lessonId] = noteText;
        saveState(state);
      }
    },

    saveQuizResult(courseId, quizId, scorePercent) {
      const state = loadState();
      const studentId = this.getCurrentUser().id;
      const enrollment = state.enrollments.find(e => e.studentId === studentId && e.courseId === courseId);

      if (enrollment) {
        if (!enrollment.quizScores) enrollment.quizScores = {};
        enrollment.quizScores[quizId] = scorePercent;
        saveState(state);
      }
    },

    // Analytics for Trainers
    getTrainerStats(trainerId) {
      const state = loadState();
      const tId = trainerId || this.getCurrentUser().id;
      const trainerCourses = state.courses.filter(c => c.trainerId === tId);
      const trainerCourseIds = trainerCourses.map(c => c.id);

      const trainerPurchases = state.purchases.filter(p => p.trainerId === tId || trainerCourseIds.includes(p.courseId));
      const totalRevenue = trainerPurchases.reduce((acc, p) => acc + (parseFloat(p.amount) || 0), 0);
      const totalStudents = trainerCourses.reduce((acc, c) => acc + (c.studentsCount || 0), 0);

      const wallet = this.getWallet(tId);

      return {
        coursesCount: trainerCourses.length,
        totalRevenue: totalRevenue.toFixed(2),
        walletBalance: wallet.balance,
        totalStudents,
        averageRating: trainerCourses.length > 0 ? (trainerCourses.reduce((acc, c) => acc + parseFloat(c.rating || 5), 0) / trainerCourses.length).toFixed(1) : '5.0',
        courses: trainerCourses,
        recentPurchases: trainerPurchases.reverse()
      };
    }
  };
})();
