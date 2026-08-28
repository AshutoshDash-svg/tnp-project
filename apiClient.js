// EduLearn Frontend REST API Client
(function () {
  const API_BASE = '/api';

  window.EduApi = {
    async login(email, password, requiredRole) {
      try {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, requiredRole })
        });
        return await res.json();
      } catch (e) {
        console.warn('Backend API fetch error, falling back to store:', e);
        return { success: false, message: 'Could not connect to MySQL server backend.' };
      }
    },

    async register(name, email, password, role, bio) {
      try {
        const res = await fetch(`${API_BASE}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, role, bio })
        });
        return await res.json();
      } catch (e) {
        return { success: false, message: 'Could not connect to backend.' };
      }
    },

    async fetchCourses() {
      try {
        const res = await fetch(`${API_BASE}/courses`);
        const data = await res.json();
        if (data.success && data.courses && data.courses.length > 0) {
          return data.courses;
        }
      } catch (e) {
        console.warn('Using client store fallback for courses:', e);
      }
      return window.EduStore ? window.EduStore.getCourses() : [];
    },

    async uploadCourse(coursePayload) {
      try {
        const res = await fetch(`${API_BASE}/courses/upload`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(coursePayload)
        });
        const data = await res.json();
        if (data.success) {
          // Also save in store for instant reactivity
          window.EduStore.addCourse(coursePayload);
          return data;
        }
        return data;
      } catch (e) {
        // Fallback to local store
        const created = window.EduStore.addCourse(coursePayload);
        return { success: true, courseId: created.id, message: 'Course uploaded' };
      }
    },

    async payWithWallet(studentId, courseId) {
      try {
        const res = await fetch(`${API_BASE}/wallet/pay`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId, courseId })
        });
        const data = await res.json();
        if (data.success) {
          window.EduStore.enrollCourseWithWallet(courseId);
          return data;
        }
        return data;
      } catch (e) {
        // Fallback to store logic
        return window.EduStore.enrollCourseWithWallet(courseId);
      }
    },

    async addVirtualFunds(studentId, amount) {
      try {
        const res = await fetch(`${API_BASE}/wallet/topup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId, amount })
        });
        const data = await res.json();
        if (data.success) {
          window.EduStore.addVirtualFunds(studentId, amount);
          return data.newBalance;
        }
      } catch (e) {
        return window.EduStore.addVirtualFunds(studentId, amount);
      }
    }
  };
})();
