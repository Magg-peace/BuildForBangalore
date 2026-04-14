# Quick MySQL Commands for MediNest

## Connection
```bash
mysql -u root -p medinest
```

## Check Database Status
```sql
-- Show all tables
SHOW TABLES;

-- Show database size
SELECT 
  table_name, 
  ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.tables
WHERE table_schema = 'medinest';

-- Count total users
SELECT COUNT(*) as total_users FROM users;

-- Count total appointments
SELECT COUNT(*) as total_appointments FROM appointments;
```

## User Management
```sql
-- View all users
SELECT id, name, email, user_type, created_at FROM users;

-- Find user by email
SELECT * FROM users WHERE email = 'test@example.com';

-- Count users by type
SELECT user_type, COUNT(*) as count FROM users GROUP BY user_type;

-- Delete specific user (BE CAREFUL!)
DELETE FROM users WHERE email = 'test@example.com';

-- Clear all users (WARNING - deletes everything!)
DELETE FROM users;
```

## Hospital Operations
```sql
-- View all hospitals
SELECT id, name, city, rating FROM hospitals;

-- Add test hospital
INSERT INTO hospitals (id, name, city, state, rating, specialization, contact)
VALUES ('hosp_001', 'City Hospital', 'Bangalore', 'Karnataka', 4.8, 'Maternal', '+91-9999999999');

-- Find hospitals by city
SELECT * FROM hospitals WHERE city = 'Bangalore';

-- Update hospital rating
UPDATE hospitals SET rating = 4.9 WHERE id = 'hosp_001';
```

## Government Schemes
```sql
-- View all schemes
SELECT id, name, category, launch_date FROM schemes;

-- Count schemes by category
SELECT category, COUNT(*) as count FROM schemes GROUP BY category;
```

## Health Reports
```sql
-- View user reports
SELECT r.id, u.name, r.report_type, r.created_at
FROM health_reports r
JOIN users u ON r.user_id = u.id;

-- Delete old reports (before specific date)
DELETE FROM health_reports WHERE created_at < '2025-01-01';
```

## Chat Messages
```sql
-- View recent chat messages
SELECT 
  c.id,
  u.name,
  c.user_message,
  c.bot_response,
  c.created_at
FROM chat_messages c
JOIN users u ON c.user_id = u.id
ORDER BY c.created_at DESC
LIMIT 10;

-- Count messages per user
SELECT user_id, COUNT(*) as message_count
FROM chat_messages
GROUP BY user_id;
```

## Appointments
```sql
-- View all appointments
SELECT 
  a.id,
  u.name,
  h.name as hospital,
  a.appointment_date,
  a.status
FROM appointments a
JOIN users u ON a.user_id = u.id
JOIN hospitals h ON a.hospital_id = h.id;

-- Future appointments
SELECT *
FROM appointments
WHERE appointment_date > NOW();

-- Pending appointments
SELECT *
FROM appointments
WHERE status = 'pending';

-- Mark appointment as completed
UPDATE appointments SET status = 'completed' WHERE id = 'appt_001';
```

## Data Export/Import
```bash
# Backup database
mysqldump -u root -p medinest > medinest_backup.sql

# Restore from backup
mysql -u root -p medinest < medinest_backup.sql

# Export specific table
mysqldump -u root -p medinest users > users_backup.sql

# Export as CSV
mysql -u root -p medinest -e "SELECT * FROM users" > users.csv

# Export with custom format
mysql -u root -p medinest << EOF > users_export.txt
SELECT CONCAT(id, '|', name, '|', email, '|', user_type) as user_data FROM users;
EOF
```

## Performance Analysis
```sql
-- Show slow query log status
SHOW VARIABLES LIKE 'slow_query%';

-- Analyze table
ANALYZE TABLE users;

-- Check table integrity
CHECK TABLE users;

-- Optimize table
OPTIMIZE TABLE users;

-- Show index information
SHOW INDEX FROM users;
```

## Database Maintenance
```sql
-- Show database variables
SHOW VARIABLES;

-- Show current connections
SHOW PROCESSLIST;

-- Kill specific connection
KILL <process_id>;

-- Check database for errors
REPAIR TABLE users;

-- Get last insert ID
SELECT LAST_INSERT_ID();

-- Show current user and database
SELECT USER(), DATABASE();
```

## Date/Time Operations
```sql
-- Users created today
SELECT * FROM users WHERE DATE(created_at) = CURDATE();

-- Users created in last 7 days
SELECT * FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY);

-- Users created in specific month
SELECT * FROM users 
WHERE YEAR(created_at) = 2026 
AND MONTH(created_at) = 4;

-- Appointments in next 7 days
SELECT * FROM appointments 
WHERE appointment_date BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY);
```

## Risk Analytics
```sql
-- Total users by type
SELECT user_type, COUNT(*) as count FROM users GROUP BY user_type;

-- Active users (with login in last 30 days)
SELECT COUNT(DISTINCT user_id) FROM chat_messages 
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY);

-- Popular hospitals (by appointments)
SELECT h.name, COUNT(*) as appointment_count
FROM appointments a
JOIN hospitals h ON a.hospital_id = h.id
GROUP BY h.name
ORDER BY appointment_count DESC;

-- Chat statistics
SELECT u.user_type, COUNT(*) as total_messages
FROM chat_messages c
JOIN users u ON c.user_id = u.id
GROUP BY u.user_type;
```

## Sample Test Data
```sql
-- Insert test user
INSERT INTO users (id, name, email, password, user_type, phone, created_at)
VALUES ('user_test_001', 'Test Mother', 'mother@test.com', '$2a$10$...', 'mother', '+9199999999', NOW());

-- Insert test hospital
INSERT INTO hospitals (id, name, city, state, rating, specialization)
VALUES ('hosp_test_001', 'Test Hospital', 'Bangalore', 'Karnataka', 4.5, 'Maternal');

-- Insert test appointment
INSERT INTO appointments (id, user_id, hospital_id, appointment_date, reason, status)
VALUES ('appt_test_001', 'user_test_001', 'hosp_test_001', NOW(), 'Checkup', 'pending');
```

## Troubleshooting Queries
```sql
-- Find duplicate emails
SELECT email, COUNT(*) 
FROM users 
GROUP BY email 
HAVING COUNT(*) > 1;

-- Find users without passwords (OAuth users)
SELECT * FROM users WHERE password IS NULL;

-- Find broken foreign keys
SELECT * FROM appointments WHERE user_id NOT IN (SELECT id FROM users);

-- Check table status
SHOW TABLE STATUS FROM medinest;
```

## Exit
```sql
EXIT;
```

---

**Notes:**
- Replace `root` with your MySQL username
- Replace `medinest` with the database name
- Always backup before running DELETE or UPDATE queries
- Use these commands during development and testing
- For production, use proper ORM or query builders
