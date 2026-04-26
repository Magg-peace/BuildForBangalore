import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const connectionConfig = {
  host: process.env.MYSQL_HOST || '127.0.0.1',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '2005',
  database: process.env.MYSQL_DATABASE || 'medinest',
  port: process.env.MYSQL_PORT || 3306,
  multipleStatements: true
};

async function init() {
  try {
    const connection = await mysql.createConnection(connectionConfig);
    console.log('Connected to MySQL!');

    // Users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255),
        user_type ENUM('mother', 'parent', 'healthworker', 'doctor') DEFAULT 'mother',
        phone VARCHAR(20),
        google_id VARCHAR(255),
        picture VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Users table ready.');
    await connection.end();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

init();
