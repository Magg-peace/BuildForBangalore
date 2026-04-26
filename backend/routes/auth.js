import express from 'express';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import pool from '../config/database.js';

const router = express.Router();

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, userType: user.user_type },
    process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    { expiresIn: '30d' }
  );
};

// Email/Password Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const connection = await pool.getConnection();
    
    // Find user by email
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    // Check password (if user has password - not OAuth user)
    if (!user.password) {
      connection.release();
      return res.status(401).json({
        success: false,
        message: 'Please login with Google OAuth'
      });
    }

    const passwordMatch = await bcryptjs.compare(password, user.password);
    
    if (!passwordMatch) {
      connection.release();
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const token = generateToken(user);
    connection.release();

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.user_type,
        phone: user.phone
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: err.message
    });
  }
});

// Email/Password Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, userType, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      });
    }

    const connection = await pool.getConnection();

    // Check if user already exists
    const [existingUsers] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      connection.release();
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);
    const userId = `user_${Date.now()}`;

    // Create user
    await connection.execute(
      'INSERT INTO users (id, name, email, password, user_type, phone) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, name, email, hashedPassword, userType || 'mother', phone || '']
    );

    const token = generateToken({
      id: userId,
      email,
      user_type: userType || 'mother'
    });

    connection.release();

    res.status(201).json({
      success: true,
      token,
      user: {
        id: userId,
        name,
        email,
        userType: userType || 'mother',
        phone: phone || ''
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Signup failed',
      error: err.message
    });
  }
});

// Google OAuth Login
router.post('/google-login', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Google token is required'
      });
    }

    const decoded = jwt.decode(token);
    
    if (!decoded || !decoded.email) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Google token'
      });
    }

    const { email, name, picture, sub } = decoded;
    const connection = await pool.getConnection();

    // Check if user exists
    const [existingUsers] = await connection.execute(
      'SELECT * FROM users WHERE email = ? OR google_id = ?',
      [email, sub]
    );

    let user;
    if (existingUsers.length > 0) {
      user = existingUsers[0];
    } else {
      // Create new user with Google data
      const userId = `user_${Date.now()}`;
      await connection.execute(
        'INSERT INTO users (id, name, email, user_type, google_id, picture) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, name || 'User', email, 'mother', sub, picture || '']
      );
      user = { id: userId, name: name || 'User', email, user_type: 'mother', google_id: sub, picture };
    }

    const jwtToken = generateToken(user);
    connection.release();

    res.json({
      success: true,
      token: jwtToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.user_type,
        phone: user.phone || '',
        picture: user.picture || ''
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Google login failed',
      error: err.message
    });
  }
});

// Google OAuth Signup
router.post('/google-signup', async (req, res) => {
  try {
    const { token, userType } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Google token is required'
      });
    }

    const decoded = jwt.decode(token);
    
    if (!decoded || !decoded.email) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Google token'
      });
    }

    const { email, name, picture, sub } = decoded;
    const connection = await pool.getConnection();

    // Check if user exists
    const [existingUsers] = await connection.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    let user;
    if (existingUsers.length > 0) {
      user = existingUsers[0];
      // Update user type if provided
      if (userType) {
        await connection.execute(
          'UPDATE users SET user_type = ? WHERE id = ?',
          [userType, user.id]
        );
        user.user_type = userType;
      }
    } else {
      const userId = `user_${Date.now()}`;
      await connection.execute(
        'INSERT INTO users (id, name, email, user_type, google_id, picture) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, name || 'User', email, userType || 'mother', sub, picture || '']
      );
      user = { id: userId, name: name || 'User', email, user_type: userType || 'mother', google_id: sub, picture };
    }

    const jwtToken = generateToken(user);
    connection.release();

    res.json({
      success: true,
      token: jwtToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.user_type,
        phone: user.phone || '',
        picture: user.picture || ''
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Google signup failed',
      error: err.message
    });
  }
});

// Request OTP
router.post('/request-otp', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // In production, send OTP via email service (SendGrid, AWS SES, etc.)
    console.log(`OTP for ${email}: ${otp}`);

    // Store OTP in session/cache (for simplicity using memory for now)
    // In production, use Redis
    global.otpStore = global.otpStore || {};
    global.otpStore[email] = {
      code: otp,
      expiresAt: Date.now() + 5 * 60 * 1000
    };

    res.json({
      success: true,
      message: 'OTP sent to your email',
      testOTP: otp // Remove in production
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to send OTP',
      error: err.message
    });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and OTP are required'
      });
    }

    global.otpStore = global.otpStore || {};
    const storedOTP = global.otpStore[email];
    
    if (!storedOTP) {
      return res.status(401).json({
        success: false,
        message: 'No OTP found for this email'
      });
    }

    if (storedOTP.expiresAt < Date.now()) {
      delete global.otpStore[email];
      return res.status(401).json({
        success: false,
        message: 'OTP has expired'
      });
    }

    if (storedOTP.code !== otp) {
      return res.status(401).json({
        success: false,
        message: 'Invalid OTP'
      });
    }

    res.json({
      success: true,
      message: 'OTP verified'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'OTP verification failed',
      error: err.message
    });
  }
});

// Reset Password
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, OTP, and new password are required'
      });
    }

    global.otpStore = global.otpStore || {};
    const storedOTP = global.otpStore[email];
    
    if (!storedOTP || storedOTP.code !== otp || storedOTP.expiresAt < Date.now()) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    const connection = await pool.getConnection();

    // Check if user exists
    const [users] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const hashedPassword = await bcryptjs.hash(newPassword, 10);

    // Update password
    await connection.execute(
      'UPDATE users SET password = ? WHERE email = ?',
      [hashedPassword, email]
    );

    delete global.otpStore[email];
    connection.release();

    res.json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Password reset failed',
      error: err.message
    });
  }
});

// Verify JWT Token
router.post('/verify-token', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    res.json({
      success: true,
      user: decoded
    });
  } catch (err) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Logout failed'
    });
  }
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
      error: err.message
    });
  }
};

// Update User Profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, email, phone, user_type, userType } = req.body;
    const userId = req.userId;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }

    const connection = await pool.getConnection();

    // Check if email is already taken by another user
    const [existingUsers] = await connection.execute(
      'SELECT id FROM users WHERE email = ? AND id != ?',
      [email, userId]
    );

    if (existingUsers.length > 0) {
      connection.release();
      return res.status(400).json({
        success: false,
        message: 'Email is already registered'
      });
    }

    // Update user profile
    const { medical_history, family_members, emergency_contacts } = req.body;
    await connection.execute(
      'UPDATE users SET name = ?, email = ?, phone = ?, user_type = ?, medical_history = ?, family_members = ?, emergency_contacts = ? WHERE id = ?',
      [
        name, 
        email, 
        phone || null, 
        req.body.userType || user_type || 'mother',
        medical_history ? JSON.stringify(medical_history) : null,
        family_members ? JSON.stringify(family_members) : null,
        emergency_contacts ? JSON.stringify(emergency_contacts) : null,
        userId
      ]
    );

    // Get updated user
    const [users] = await connection.execute(
      'SELECT id, name, email, phone, user_type, medical_history, family_members, emergency_contacts, created_at FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    const user = users[0];

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        userType: user.user_type,
        medicalHistory: user.medical_history ? JSON.parse(user.medical_history) : [],
        familyMembers: user.family_members ? JSON.parse(user.family_members) : [],
        emergencyContacts: user.emergency_contacts ? JSON.parse(user.emergency_contacts) : [],
        created_at: user.created_at
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: err.message
    });
  }
});

// Change Password
router.post('/change-password', verifyToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.userId;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current and new passwords are required'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters'
      });
    }

    const connection = await pool.getConnection();

    // Get user
    const [users] = await connection.execute(
      'SELECT password FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = users[0];

    // Check if user has a password (not an OAuth-only account)
    if (!user.password) {
      connection.release();
      return res.status(400).json({
        success: false,
        message: 'This account uses social login. Please reset password through your provider.'
      });
    }

    // Verify current password
    const passwordMatch = await bcryptjs.compare(currentPassword, user.password);
    if (!passwordMatch) {
      connection.release();
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Hash new password
    const hashedPassword = await bcryptjs.hash(newPassword, 10);

    // Update password
    await connection.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, userId]
    );

    connection.release();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to change password',
      error: err.message
    });
  }
});

// Get Profile Data
router.get('/profile-data', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const connection = await pool.getConnection();
    const [users] = await connection.execute(
      'SELECT medical_history, family_members, emergency_contacts FROM users WHERE id = ?',
      [userId]
    );
    connection.release();

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const user = users[0];
    res.json({
      success: true,
      medicalHistory: user.medical_history ? JSON.parse(user.medical_history) : [],
      familyMembers: user.family_members ? JSON.parse(user.family_members) : [],
      emergencyContacts: user.emergency_contacts ? JSON.parse(user.emergency_contacts) : []
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile data',
      error: err.message
    });
  }
});

// Save Extra Profile Data (Medical, Family, Emergency)
router.post('/save-extra', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const { type, data } = req.body; // type: 'medical', 'family', 'emergency'
    
    let column;
    if (type === 'medical') column = 'medical_history';
    else if (type === 'family') column = 'family_members';
    else if (type === 'emergency') column = 'emergency_contacts';
    else return res.status(400).json({ success: false, message: 'Invalid data type' });

    const connection = await pool.getConnection();
    await connection.execute(
      `UPDATE users SET ${column} = ? WHERE id = ?`,
      [JSON.stringify(data), userId]
    );
    connection.release();

    res.json({ success: true, message: 'Data saved successfully' });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to save profile data',
      error: err.message
    });
  }
});

export default router;
