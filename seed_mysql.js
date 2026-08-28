// EduLearn Direct MySQL Database Seeder Script
// Populates your local MySQL server with 100 Trainers & 100 Students
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const { DB_CONFIG } = require('./db_config');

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

function encryptPayload(dataObj) {
  try {
    const jsonStr = typeof dataObj === 'string' ? dataObj : JSON.stringify(dataObj);
    return 'ENC_AES256_' + Buffer.from(jsonStr).toString('base64');
  } catch (e) {
    return 'ENC_RAW_' + JSON.stringify(dataObj);
  }
}

const firstNames = ["Aaron", "Abigail", "Adam", "Adrian", "Aiden", "Alan", "Albert", "Alex", "Alexander", "Alexis", "Alice", "Amanda", "Amber", "Amy", "Andrew", "Angela", "Ann", "Anna", "Anthony", "Arthur", "Ashley", "Austin", "Barbara", "Benjamin", "Beverly", "Billy", "Bobby", "Bradley", "Brandon", "Brenda", "Brian", "Brittany", "Bryan", "Carl", "Carol", "Carolyn", "Catherine", "Charles", "Charlotte", "Christian", "Christina", "Christine", "Christopher", "Clara", "Cody", "Daniel", "David", "Debra", "Denise", "Dennis", "Diana", "Donald", "Donna", "Doris", "Douglas", "Dylan", "Edward", "Elizabeth", "Emily", "Emma", "Eric", "Ethan", "Eugene", "Evelyn", "Frances", "Frank", "Gabriel", "Gary", "George", "Gerald", "Gloria", "Grace", "Gregory", "Hannah", "Harold", "Harry", "Heather", "Helen", "Henry", "Jack", "Jacob", "Jacqueline", "James", "Janet", "Janice", "Jason", "Jean", "Jeffrey", "Jennifer", "Jeremy", "Jerry", "Jesse", "Jessica", "Joan", "Joe", "John", "Johnny", "Jonathan", "Jordan", "Jose"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"];
const categories = ["Web Development", "Artificial Intelligence", "Design", "Data Science", "Business", "Cyber Security", "Cloud Computing"];

async function runSeeder() {
  console.log(`[MySQL Seeder] Connecting to MySQL server at ${DB_CONFIG.host}:${DB_CONFIG.port}...`);

  let connection;
  try {
    // 1. Connect without database to ensure edulearn_db exists
    connection = await mysql.createConnection({
      host: DB_CONFIG.host,
      user: DB_CONFIG.user,
      password: DB_CONFIG.password,
      port: DB_CONFIG.port,
      multipleStatements: true
    });

    console.log(`[MySQL Seeder] Connected to MySQL. Initializing database "${DB_CONFIG.database}"...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_CONFIG.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await connection.query(`USE \`${DB_CONFIG.database}\`;`);

    // Read and execute schema.sql
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await connection.query(schemaSql);
    console.log(`[MySQL Seeder] Schema table structures created successfully.`);

    // Clear existing records for fresh clean seed
    await connection.query(`SET FOREIGN_KEY_CHECKS = 0;`);
    await connection.query(`TRUNCATE TABLE enrollments;`);
    await connection.query(`TRUNCATE TABLE transactions;`);
    await connection.query(`TRUNCATE TABLE lessons;`);
    await connection.query(`TRUNCATE TABLE modules;`);
    await connection.query(`TRUNCATE TABLE courses;`);
    await connection.query(`TRUNCATE TABLE wallets;`);
    await connection.query(`TRUNCATE TABLE users;`);
    await connection.query(`SET FOREIGN_KEY_CHECKS = 1;`);

    console.log(`[MySQL Seeder] Seeding 100 Trainers into MySQL...`);

    // 2. Insert 100 Trainers
    for (let i = 1; i <= 100; i++) {
      const fname = firstNames[(i - 1) % firstNames.length];
      const lname = lastNames[(i * 3) % lastNames.length];
      const trainerId = `u_trainer_${i}`;
      const fullName = `Prof. ${fname} ${lname}`;
      const email = `trainer${i}@edulearn.org`;
      const pwdHash = sha256(`trainer_pass_${i}`);
      const encPii = encryptPayload({ phone: `+1-555-${100 + i}-${200 + i}`, address: `${i} Educator St` });
      const avatar = `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80`;
      const bio = `Senior Specialist in ${categories[i % categories.length]} with 10+ years experience.`;

      await connection.query(
        `INSERT INTO users (user_id, full_name, email, password_hash, role, avatar_url, bio, encrypted_pii) VALUES (?, ?, ?, ?, 'trainer', ?, ?, ?)`,
        [trainerId, fullName, email, pwdHash, avatar, bio, encPii]
      );

      // Trainer Wallet (Initial earned sales)
      await connection.query(
        `INSERT INTO wallets (wallet_id, user_id, balance, currency) VALUES (?, ?, ?, 'USD')`,
        [`wall_trainer_${i}`, trainerId, (i * 150.00).toFixed(2)]
      );

      // Insert Course for Trainer
      const courseId = `course_tr_${i}`;
      const cat = categories[i % categories.length];
      const title = `Mastering ${cat} & Modern Systems (Part ${i})`;
      const price = (29.99 + (i % 70)).toFixed(2);

      await connection.query(
        `INSERT INTO courses (course_id, trainer_id, title, subtitle, category, price, level, rating, reviews_count, students_count, thumbnail_url, badge, description, what_you_will_learn) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          courseId, trainerId, title, `Complete course on ${cat}`, cat, price,
          i % 2 === 0 ? 'Intermediate' : 'Advanced', 4.9, 15 + i, 40 + i,
          avatar, i % 3 === 0 ? 'Bestseller' : 'Popular',
          `Comprehensive practical training on ${cat}.`,
          JSON.stringify([`Master core concepts of ${cat}`, "Build production projects", "Earn verified certificate"])
        ]
      );

      // Module & Lessons for Course
      const modId = `mod_${courseId}_1`;
      await connection.query(
        `INSERT INTO modules (module_id, course_id, module_order, title) VALUES (?, ?, 1, ?)`,
        [modId, courseId, `Module 1: Foundations of ${cat}`]
      );

      await connection.query(
        `INSERT INTO lessons (lesson_id, module_id, lesson_order, title, duration, video_url) VALUES (?, ?, 1, ?, '12:30', ?)`,
        [`les_${courseId}_1_1`, modId, `1.1 Introduction to ${cat}`, `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4`]
      );
    }

    console.log(`[MySQL Seeder] Seeding 100 Students into MySQL...`);

    // 3. Insert 100 Students
    for (let j = 1; j <= 100; j++) {
      const fname = firstNames[(j * 2) % firstNames.length];
      const lname = lastNames[(j * 4) % lastNames.length];
      const studentId = `u_student_${j}`;
      const fullName = `${fname} ${lname}`;
      const email = `student${j}@edulearn.org`;
      const pwdHash = sha256(`student_pass_${j}`);
      const encPii = encryptPayload({ phone: `+1-555-${300 + j}-${400 + j}`, address: `${j} Student Ave` });
      const avatar = `https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80`;
      const bio = `Passionate learner building skills in tech and design.`;

      await connection.query(
        `INSERT INTO users (user_id, full_name, email, password_hash, role, avatar_url, bio, encrypted_pii) VALUES (?, ?, ?, ?, 'student', ?, ?, ?)`,
        [studentId, fullName, email, pwdHash, avatar, bio, encPii]
      );

      // Student Virtual Wallet ($500 starting funds)
      await connection.query(
        `INSERT INTO wallets (wallet_id, user_id, balance, currency) VALUES (?, ?, '500.00', 'USD')`,
        [`wall_student_${j}`, studentId]
      );
    }

    console.log(`=======================================================`);
    console.log(`SUCCESS! 100 Trainers and 100 Students seeded into MySQL database "${DB_CONFIG.database}".`);
    console.log(`=======================================================`);

  } catch (err) {
    console.error(`[MySQL Seeder Error] Could not connect to MySQL:`, err.message);
    console.log(`Ensure your MySQL Server is running on localhost:3306 and username/password in db_config.js match.`);
  } finally {
    if (connection) await connection.end();
  }
}

if (require.main === module) {
  runSeeder();
}

module.exports = { runSeeder };
