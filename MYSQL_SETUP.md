# 🗄️ MySQL Database Setup Guide

## 📋 What's Changed
- ✅ Switched from **MongoDB** to **MySQL**
- ✅ Added password hashing with **bcryptjs**
- ✅ Created database connection pool with **mysql2**
- ✅ Automatic table initialization on startup
- ✅ Support for 6 core tables (Users, Hospitals, Schemes, Reports, Chat, Appointments)

---

## 🚀 Quick Start

### Prerequisites
- MySQL Server installed and running
- Node.js 16+
- npm/yarn

### Step 1: Install MySQL

**Windows (Using Chocolatey):**
```bash
choco install mysql
```

**Windows (Manual):**
1. Download from https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. Set root password during installation

**Mac:**
```bash
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

### Step 2: Verify MySQL is Running

```bash
mysql --version
mysql -u root -p
```

If you can connect, you're good to go!

### Step 3: Update Backend Configuration

Edit `backend/.env`:
```
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_root_password
MYSQL_DATABASE=medinest
MYSQL_PORT=3306
```

### Step 4: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- **mysql2** - MySQL driver for Node.js
- **bcryptjs** - Password hashing library
- All other existing dependencies

### Step 5: Start Backend Server

```bash
node server.js
```

You should see:
```
🚀 MediNest AI Backend Server
📍 Running on http://localhost:5000
⏳ Initializing MySQL Database...
✅ MySQL Database Connected Successfully
✅ Database tables created successfully
✅ Services ready:
```

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255),
  user_type ENUM('mother', 'parent', 'healthworker', 'doctor'),
  phone VARCHAR(20),
  google_id VARCHAR(255),
  picture VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

### Hospitals Table
```sql
CREATE TABLE hospitals (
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
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Government Schemes Table
```sql
CREATE TABLE schemes (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  eligibility TEXT,
  benefits TEXT,
  launch_date DATE,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Health Reports Table
```sql
CREATE TABLE health_reports (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  report_type VARCHAR(100),
  analysis TEXT,
  file_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

### Chat Messages Table
```sql
CREATE TABLE chat_messages (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  user_message TEXT,
  bot_response TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

### Appointments Table
```sql
CREATE TABLE appointments (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  hospital_id VARCHAR(50) NOT NULL,
  appointment_date DATETIME,
  reason TEXT,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
)
```

---

## 🔍 Verify Database Setup

### Check if Database Exists:
```bash
mysql -u root -p -e "SHOW DATABASES;"
```

### View Tables:
```bash
mysql -u root -p medinest -e "SHOW TABLES;"
```

### Check Users Table:
```bash
mysql -u root -p medinest -e "SELECT * FROM users;"
```

### View All Data with Formatting:
```bash
mysql -u root -p medinest -e "SELECT id, name, email, user_type, created_at FROM users;"
```

---

## 🧪 Test Authentication with MySQL

### Create New User (Signup):
1. Go to http://localhost:3000/signup
2. Fill the form and create account
3. Check database:
   ```bash
   mysql -u root -p medinest -e "SELECT name, email, user_type FROM users;"
   ```

### Login:
1. Go to http://localhost:3000/login
2. Use the email and password you just created
3. Should successfully login

### Check Password Hashing:
```bash
mysql -u root -p medinest -e "SELECT email, password FROM users LIMIT 1;"
```
Password will be a bcrypt hash like: `$2a$10$...`

---

## 🔐 Security Best Practices

### 1. Change Root Password (if not already done):
```bash
mysql -u root -p
ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_new_strong_password';
FLUSH PRIVILEGES;
EXIT;
```

### 2. Create Application User (Recommended for Production):
```bash
mysql -u root -p
CREATE USER 'medinest_user'@'localhost' IDENTIFIED BY 'strong_password_123';
GRANT ALL PRIVILEGES ON medinest.* TO 'medinest_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Then update `.env`:
```
MYSQL_USER=medinest_user
MYSQL_PASSWORD=strong_password_123
```

### 3. Backup Database Regularly:
```bash
mysqldump -u root -p medinest > medinest_backup_$(date +%Y%m%d_%H%M%S).sql
```

### 4. Restore from Backup:
```bash
mysql -u root -p medinest < medinest_backup_20260413_170000.sql
```

---

## ❌ Troubleshooting

### Issue: "Can't connect to MySQL server"
**Solution:**
1. Check if MySQL is running:
   ```bash
   # Windows
   tasklist | findstr mysql
   # Mac
   brew services list
   # Linux
   systemctl status mysql
   ```
2. Start MySQL if not running:
   ```bash
   # Windows - run in PowerShell as Admin
   net start MySQL80
   # Mac
   brew services start mysql
   # Linux
   sudo systemctl start mysql
   ```

### Issue: "Access denied for user 'root'"
**Solution:**
Check your password in `.env` matches your MySQL root password:
```bash
mysql -u root -p
```

If you forgot the password, reset it:
**Windows:**
```bash
mysqld --skip-grant-tables
# In another terminal
mysql -u root
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
```

### Issue: "Connection pool timeout"
**Solution:**
- Increase connection limit in `config/database.js`:
  ```js
  connectionLimit: 20,  // Increase from 10
  ```
- Check if MySQL process is consuming resources
- Restart MySQL server

### Issue: "Table already exists error"
**Solution:**
This is normal if you restart the server. It just means tables are already created and won't be re-created.

---

## 📈 Performance Tips

### 1. Add Indexes for Common Queries:
```sql
mysql -u root -p medinest << EOF
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_user_id ON appointments(user_id);
CREATE INDEX idx_hospital_id ON appointments(hospital_id);
EOF
```

### 2. Monitor Database Size:
```bash
mysql -u root -p medinest -e "SELECT table_name, round(((data_length + index_length) / 1024 / 1024), 2) AS 'Table Size (MB)' FROM information_schema.tables WHERE table_schema = 'medinest';"
```

### 3. Optimize Tables:
```bash
mysql -u root -p medinest -e "OPTIMIZE TABLE users, hospitals, schemes, health_reports, chat_messages, appointments;"
```

---

## 🔄 Migration from Mock Data

If you had test data using mock in-memory storage:
1. Old test data is lost (this is expected)
2. Create new test accounts by signing up
3. All new data persists in MySQL

---

## 📚 Useful Commands

```bash
# Connect to database
mysql -u root -p medinest

# List all databases
SHOW DATABASES;

# Select database
USE medinest;

# List all tables
SHOW TABLES;

# Describe table structure
DESCRIBE users;

# Count records in table
SELECT COUNT(*) FROM users;

# Delete all records (WARNING!)
DELETE FROM users;

# Drop database (WARNING!)
DROP DATABASE medinest;

# Connection info
STATUS;

# Exit
EXIT;
```

---

## ✅ Verification Checklist

- [ ] MySQL Server installed and running
- [ ] `.env` file updated with MySQL credentials
- [ ] `npm install` completed in backend
- [ ] Backend started with `node server.js`
- [ ] "MySQL Database Connected Successfully" message appears
- [ ] "Database tables created successfully" message appears
- [ ] Can create new user account via frontend
- [ ] Can login with new account
- [ ] Password is hashed in database (not plain text)

---

## 🎉 You're Ready!

Your MediNest application is now using MySQL as the database. All user data, hospital information, schemes, reports, and chat messages are persisted in the database and will survive server restarts.

**Start your full stack:**
```bash
# Terminal 1 - Frontend
cd frontend && npm run dev

# Terminal 2 - Backend (MySQL)
cd backend && node server.js

# Terminal 3 - AI Service
cd ai-service && uvicorn main:app --reload
```

Visit http://localhost:3000 to test! 🚀
