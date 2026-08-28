// EduLearn MySQL Database Connection Configuration
const mysql = require('mysql2/promise');

const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'edulearn_db',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;

async function getDbConnection() {
  if (!pool) {
    try {
      pool = mysql.createPool(DB_CONFIG);
      // Test connection
      const connection = await pool.getConnection();
      console.log(`[MySQL] Connected successfully to MySQL database "${DB_CONFIG.database}" at ${DB_CONFIG.host}:${DB_CONFIG.port}`);
      connection.release();
    } catch (err) {
      console.warn(`[MySQL Notice] Direct MySQL connection to localhost:3306 failed or MySQL service is starting (${err.message}).`);
    }
  }
  return pool;
}

module.exports = {
  DB_CONFIG,
  getDbConnection
};
