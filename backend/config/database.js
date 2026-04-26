import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Create a connection pool for better performance
// Create connection config
const connectionConfig = {
  host: process.env.MYSQL_HOST || '127.0.0.1',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '2005',
  database: process.env.MYSQL_DATABASE || 'medinest',
  port: process.env.MYSQL_PORT || 3306,
  multipleStatements: true
};

// Test database connection
export async function testConnection() {
  try {
    const connection = await mysql.createConnection(connectionConfig);
    console.log('✅ MySQL Database Connected Successfully');
    await connection.end();
    return true;
  } catch (error) {
    console.error('❌ MySQL Connection Error:', error.message);
    console.error('Error Details:', {
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage
    });
    return false;
  }
}

// Initialize database tables
export async function initializeTables() {
  try {
    const connection = await mysql.createConnection(connectionConfig);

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
        medical_history TEXT,
        family_members TEXT,
        emergency_contacts TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_google_id (google_id)
      )
    `);

    // Hospitals table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS hospitals (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        city VARCHAR(100),
        state VARCHAR(100),
        rating FLOAT DEFAULT 4.5,
        specialization VARCHAR(255),
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        contact VARCHAR(20),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_city (city)
      )
    `);

    // Government Schemes table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS schemes (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        eligibility TEXT,
        benefits TEXT,
        launch_date DATE,
        category VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_category (category)
      )
    `);

    // Health Reports table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS health_reports (
        id VARCHAR(50) PRIMARY KEY,
        user_id VARCHAR(50) NOT NULL,
        report_type VARCHAR(100),
        analysis TEXT,
        file_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_user_id (user_id)
      )
    `);

    // Chatbot Messages table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id VARCHAR(50) PRIMARY KEY,
        user_id VARCHAR(50) NOT NULL,
        user_message TEXT,
        bot_response TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        INDEX idx_user_id (user_id)
      )
    `);

    // Appointments table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS appointments (
        id VARCHAR(50) PRIMARY KEY,
        user_id VARCHAR(50) NOT NULL,
        hospital_id VARCHAR(50) NOT NULL,
        appointment_date DATETIME,
        reason TEXT,
        status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (hospital_id) REFERENCES hospitals(id),
        INDEX idx_user_id (user_id),
        INDEX idx_hospital_id (hospital_id)
      )
    `);

    console.log('✅ Database tables created successfully');
    await connection.end();
    return true;
  } catch (error) {
    console.error('❌ Error initializing tables:', error.message);
    return false;
  }
}

// Create a working pool configuration
const pool = mysql.createPool({
  ...connectionConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export { connectionConfig };
export default pool;
