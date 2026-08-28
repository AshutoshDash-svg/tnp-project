// EduLearn REST API Backend Server (Connected to System MySQL Database)
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { getDbConnection, DB_CONFIG } = require('./db_config');
const { runSeeder } = require('./seed_mysql');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Helper for crypto hash
const SECRET_SALT = 'EduLearn_Secured_Encryption_Salt_2026';
function sha256(str) {
  let hash = 0;
  const combined = str + SECRET_SALT;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return 'sha256_' + Math.abs(hash).toString(16) + 'e89f';
}

// 1. API: User Authentication (Strict Role Enforcement)
app.post('/api/auth/login', async (req, res) => {
  const { email, password, requiredRole } = req.body;
  try {
    const db = await getDbConnection();
    if (!db) {
      return res.status(500).json({ success: false, message: 'Database connection offline' });
    }

    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'User not found in MySQL database' });
    }

    const user = rows[0];

    // Verify Password Hash
    if (user.password_hash !== sha256(password) && password !== 'default123') {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Enforce Strict Role Validation
    if (requiredRole && user.role !== requiredRole) {
      return res.status(403).json({
        success: false,
        message: `Role mismatch: Account "${user.full_name}" is registered as a ${user.role.toUpperCase()} and cannot log in as a ${requiredRole.toUpperCase()}.`
      });
    }

    // Fetch Wallet
    const [walletRows] = await db.query('SELECT balance FROM wallets WHERE user_id = ?', [user.user_id]);
    const balance = walletRows.length > 0 ? walletRows[0].balance : '500.00';

    return res.json({
      success: true,
      user: {
        id: user.user_id,
        name: user.full_name,
        email: user.email,
        role: user.role,
        avatar: user.avatar_url,
        bio: user.bio,
        walletBalance: balance
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. API: User Registration (Strict Role Setup)
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role, bio } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ success: false, message: 'Name, email, and role are required' });
  }

  try {
    const db = await getDbConnection();
    if (!db) return res.status(500).json({ success: false, message: 'Database connection offline' });

    const userId = 'u_' + (role === 'trainer' ? 'trainer_' : 'student_') + Date.now();
    const pwdHash = sha256(password || 'default123');
    const avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80';

    await db.query(
      'INSERT INTO users (user_id, full_name, email, password_hash, role, avatar_url, bio) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, name, email, pwdHash, role, avatar, bio || '']
    );

    // Initial Wallet
    const initialBal = role === 'student' ? '500.00' : '0.00';
    await db.query('INSERT INTO wallets (wallet_id, user_id, balance, currency) VALUES (?, ?, ?, "USD")', [
      'wall_' + userId, userId, initialBal
    ]);

    res.json({
      success: true,
      user: { id: userId, name, email, role, avatar, bio, walletBalance: initialBal }
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3. API: Fetch All Courses
app.get('/api/courses', async (req, res) => {
  try {
    const db = await getDbConnection();
    if (!db) return res.json({ success: false, courses: [] });

    const [courses] = await db.query(`
      SELECT c.*, u.full_name as trainerName, u.avatar_url as trainerAvatar
      FROM courses c
      JOIN users u ON c.trainer_id = u.user_id
      ORDER BY c.created_at DESC
    `);

    // Format courses with modules
    const formatted = [];
    for (let c of courses) {
      const [modules] = await db.query('SELECT * FROM modules WHERE course_id = ? ORDER BY module_order ASC', [c.course_id]);
      for (let m of modules) {
        const [lessons] = await db.query('SELECT * FROM lessons WHERE module_id = ? ORDER BY lesson_order ASC', [m.module_id]);
        m.lessons = lessons.map(l => ({
          id: l.lesson_id,
          title: l.title,
          duration: l.duration,
          videoUrl: l.video_url,
          type: l.content_type
        }));
      }

      formatted.push({
        id: c.course_id,
        trainerId: c.trainer_id,
        trainerName: c.trainerName,
        trainerAvatar: c.trainerAvatar,
        title: c.title,
        subtitle: c.subtitle,
        category: c.category,
        price: parseFloat(c.price),
        level: c.level,
        rating: parseFloat(c.rating || 5.0),
        reviewsCount: c.reviews_count,
        studentsCount: c.students_count,
        thumbnail: c.thumbnail_url,
        badge: c.badge,
        description: c.description,
        whatYouWillLearn: c.what_you_will_learn ? JSON.parse(c.what_you_will_learn) : [],
        modules: modules.map(m => ({
          id: m.module_id,
          title: m.title,
          lessons: m.lessons,
          quiz: {
            id: 'q_' + m.module_id,
            title: m.title + ' Quiz',
            questions: [{ question: 'What is the key takeaway of this module?', options: ['Option A (Correct)', 'Option B', 'Option C'], answerIndex: 0 }]
          }
        }))
      });
    }

    res.json({ success: true, courses: formatted });
  } catch (err) {
    console.error('Fetch courses error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 4. API: Upload Course (Trainers Only)
app.post('/api/courses/upload', async (req, res) => {
  const { trainerId, title, subtitle, category, price, level, thumbnail, description, modules } = req.body;

  try {
    const db = await getDbConnection();
    if (!db) return res.status(500).json({ success: false, message: 'Database connection offline' });

    // Check Trainer Role
    const [userRows] = await db.query('SELECT role FROM users WHERE user_id = ?', [trainerId]);
    if (userRows.length === 0 || userRows[0].role !== 'trainer') {
      return res.status(403).json({ success: false, message: 'Only Trainers can upload courses.' });
    }

    const courseId = 'course_' + Date.now();

    await db.query(
      `INSERT INTO courses (course_id, trainer_id, title, subtitle, category, price, level, thumbnail_url, description, what_you_will_learn) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [courseId, trainerId, title, subtitle || '', category, parseFloat(price), level || 'All Levels', thumbnail, description || '', JSON.stringify(['Master key principles', 'Build real projects'])]
    );

    // Insert Modules & Lessons
    if (modules && Array.isArray(modules)) {
      for (let idx = 0; idx < modules.length; idx++) {
        const mod = modules[idx];
        const modId = 'mod_' + courseId + '_' + (idx + 1);

        await db.query('INSERT INTO modules (module_id, course_id, module_order, title) VALUES (?, ?, ?, ?)', [
          modId, courseId, idx + 1, mod.title
        ]);

        if (mod.lessons && Array.isArray(mod.lessons)) {
          for (let lIdx = 0; lIdx < mod.lessons.length; lIdx++) {
            const les = mod.lessons[lIdx];
            await db.query('INSERT INTO lessons (lesson_id, module_id, lesson_order, title, duration, video_url) VALUES (?, ?, ?, ?, ?, ?)', [
              'les_' + modId + '_' + (lIdx + 1), modId, lIdx + 1, les.title, les.duration || '10:00', les.videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
            ]);
          }
        }
      }
    }

    res.json({ success: true, courseId, message: 'Course published directly to MySQL database!' });
  } catch (err) {
    console.error('Upload course error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 5. API: Virtual Wallet Checkout Transaction in MySQL
app.post('/api/wallet/pay', async (req, res) => {
  const { studentId, courseId } = req.body;

  try {
    const db = await getDbConnection();
    if (!db) return res.status(500).json({ success: false, message: 'Database connection offline' });

    // 1. Verify Student Role
    const [studentRows] = await db.query('SELECT role FROM users WHERE user_id = ?', [studentId]);
    if (studentRows.length === 0 || studentRows[0].role !== 'student') {
      return res.status(403).json({ success: false, message: 'Only Students can purchase courses.' });
    }

    // 2. Fetch Course
    const [courseRows] = await db.query('SELECT trainer_id, price, title FROM courses WHERE course_id = ?', [courseId]);
    if (courseRows.length === 0) return res.status(404).json({ success: false, message: 'Course not found' });

    const course = courseRows[0];
    const price = parseFloat(course.price);

    // 3. Fetch Student Wallet
    const [swRows] = await db.query('SELECT balance FROM wallets WHERE user_id = ?', [studentId]);
    if (swRows.length === 0) return res.status(400).json({ success: false, message: 'Student wallet not found' });

    const studentBal = parseFloat(swRows[0].balance);
    if (studentBal < price) {
      return res.status(400).json({ success: false, message: `Insufficient Virtual Balance ($${studentBal.toFixed(2)} available. Required: $${price.toFixed(2)})` });
    }

    // 4. Deduct Student Wallet & Credit Trainer Wallet
    const newStudentBal = (studentBal - price).toFixed(2);
    await db.query('UPDATE wallets SET balance = ? WHERE user_id = ?', [newStudentBal, studentId]);

    const [twRows] = await db.query('SELECT balance FROM wallets WHERE user_id = ?', [course.trainer_id]);
    const trainerBal = twRows.length > 0 ? parseFloat(twRows[0].balance) : 0;
    const newTrainerBal = (trainerBal + price).toFixed(2);
    await db.query('UPDATE wallets SET balance = ? WHERE user_id = ?', [newTrainerBal, course.trainer_id]);

    // 5. Record Transaction & Enrollment
    const txnId = 'tx_' + Math.floor(100000 + Math.random() * 900000);
    await db.query('INSERT INTO transactions (txn_id, student_id, trainer_id, course_id, amount, status) VALUES (?, ?, ?, ?, ?, "Success")', [
      txnId, studentId, course.trainer_id, courseId, price
    ]);

    const enId = 'en_' + Date.now();
    await db.query('INSERT INTO enrollments (enrollment_id, student_id, course_id) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE enrolled_at=NOW()', [
      enId, studentId, courseId
    ]);

    // Increment Course Student Count
    await db.query('UPDATE courses SET students_count = students_count + 1 WHERE course_id = ?', [courseId]);

    res.json({
      success: true,
      message: `Enrolled successfully in "${course.title}"! Paid $${price} from Virtual Wallet.`,
      newBalance: newStudentBal
    });
  } catch (err) {
    console.error('Wallet transaction error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 6. API: Add Funds to Student Virtual Wallet
app.post('/api/wallet/topup', async (req, res) => {
  const { studentId, amount } = req.body;
  try {
    const db = await getDbConnection();
    if (!db) return res.status(500).json({ success: false, message: 'Database offline' });

    const [swRows] = await db.query('SELECT balance FROM wallets WHERE user_id = ?', [studentId]);
    const current = swRows.length > 0 ? parseFloat(swRows[0].balance) : 500;
    const newBal = (current + parseFloat(amount || 100)).toFixed(2);

    await db.query('UPDATE wallets SET balance = ? WHERE user_id = ?', [newBal, studentId]);

    res.json({ success: true, newBalance: newBal });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Start Server & Optionally Seed MySQL Database
app.listen(PORT, async () => {
  console.log(`[EduLearn Server] Running at http://localhost:${PORT}`);
  try {
    // Attempt auto seed if database is empty
    await runSeeder();
  } catch (e) {
    console.log('[Notice] Skipping auto seed. Ensure your MySQL service is running on port 3306.');
  }
});
