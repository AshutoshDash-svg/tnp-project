-- ============================================================
-- EDULEARN ENCRYPTED MYSQL DATABASE SCHEMA
-- Compatible with MySQL 8.0+ / MariaDB
-- ============================================================

CREATE DATABASE IF NOT EXISTS edulearn_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE edulearn_db;

-- 1. Users Table (Stores Trainers & Students with Encrypted PII & Password Hashing)
CREATE TABLE IF NOT EXISTS users (
  user_id VARCHAR(64) PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(256) NOT NULL, -- SHA-256 / bcrypt hash
  role ENUM('trainer', 'student', 'admin') NOT NULL DEFAULT 'student',
  avatar_url TEXT,
  bio TEXT,
  encrypted_pii TEXT, -- AES-256 Encrypted Phone & Address details
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_role (role),
  INDEX idx_email (email)
) ENGINE=InnoDB;

-- 2. Virtual Wallets Table (Stores Fake Money System Balances)
CREATE TABLE IF NOT EXISTS wallets (
  wallet_id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL UNIQUE,
  balance DECIMAL(12, 2) NOT NULL DEFAULT 500.00,
  currency VARCHAR(10) NOT NULL DEFAULT 'USD',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Courses Table (Stores Trainer Uploaded Courses & Custom Pricing)
CREATE TABLE IF NOT EXISTS courses (
  course_id VARCHAR(64) PRIMARY KEY,
  trainer_id VARCHAR(64) NOT NULL,
  title VARCHAR(255) NOT NULL,
  subtitle TEXT,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL DEFAULT 49.99,
  level VARCHAR(50) DEFAULT 'All Levels',
  rating DECIMAL(3, 2) DEFAULT 5.0,
  reviews_count INT DEFAULT 0,
  students_count INT DEFAULT 0,
  thumbnail_url TEXT,
  badge VARCHAR(50) DEFAULT 'New',
  description LONGTEXT,
  what_you_will_learn LONGTEXT, -- JSON string array
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (trainer_id) REFERENCES users(user_id) ON DELETE CASCADE,
  INDEX idx_category (category),
  INDEX idx_trainer (trainer_id)
) ENGINE=InnoDB;

-- 4. Modules Table (Syllabus Structure per Course)
CREATE TABLE IF NOT EXISTS modules (
  module_id VARCHAR(64) PRIMARY KEY,
  course_id VARCHAR(64) NOT NULL,
  module_order INT NOT NULL DEFAULT 1,
  title VARCHAR(255) NOT NULL,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Lessons Table (Video URLs & Content per Module)
CREATE TABLE IF NOT EXISTS lessons (
  lesson_id VARCHAR(64) PRIMARY KEY,
  module_id VARCHAR(64) NOT NULL,
  lesson_order INT NOT NULL DEFAULT 1,
  title VARCHAR(255) NOT NULL,
  duration VARCHAR(20) DEFAULT '10:00',
  video_url TEXT NOT NULL,
  content_type VARCHAR(50) DEFAULT 'video',
  FOREIGN KEY (module_id) REFERENCES modules(module_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Encrypted Transactions Table (Fake Money Audit Ledger)
CREATE TABLE IF NOT EXISTS transactions (
  txn_id VARCHAR(64) PRIMARY KEY,
  student_id VARCHAR(64) NOT NULL,
  trainer_id VARCHAR(64) NOT NULL,
  course_id VARCHAR(64) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50) DEFAULT 'EduLearn Virtual Wallet',
  encrypted_metadata TEXT, -- Encrypted payment payload & audit hash
  status ENUM('Success', 'Pending', 'Failed', 'Refunded') DEFAULT 'Success',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (trainer_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
  INDEX idx_student (student_id),
  INDEX idx_trainer (trainer_id)
) ENGINE=InnoDB;

-- 7. Enrollments Table (Student Learning Progress & Notes)
CREATE TABLE IF NOT EXISTS enrollments (
  enrollment_id VARCHAR(64) PRIMARY KEY,
  student_id VARCHAR(64) NOT NULL,
  course_id VARCHAR(64) NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_lessons LONGTEXT, -- JSON array of completed lesson_ids
  student_notes LONGTEXT, -- Encrypted JSON key-value store of lesson notes
  quiz_scores LONGTEXT, -- JSON key-value store of quiz attempts
  UNIQUE KEY unique_student_course (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
) ENGINE=InnoDB;
