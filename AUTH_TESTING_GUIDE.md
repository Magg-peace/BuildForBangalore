# 🧪 MediNest Authentication - Complete Testing Guide

## 🎯 Quick Start

### Prerequisites
- All three services running (Frontend on 3000, Backend on 5000, AI on 8000)
- Updated `.env` files with Google Client ID (optional for email/password testing)

### Access Points
- **Frontend**: http://localhost:3000
- **Backend Health**: http://localhost:5000/health
- **AI Service**: http://localhost:8000/health

---

## ✅ Test Scenario 1: Email/Password Sign Up

### Steps:
1. Navigate to `http://localhost:3000`
2. Click **"Sign up here"** link
3. Fill in the form:
   ```
   Full Name: Priya Sharma
   Email: priya@example.com
   User Type: Expecting Mother
   Phone: +919876543210
   Password: SecurePass123!
   Confirm: SecurePass123!
   ```
4. Check password strength (should show "Strong")
5. Check "I agree to..." checkbox
6. Click **"Create Account"**

### Expected Result:
✅ Should redirect to Dashboard
✅ Navbar shows "Priya Sharma" name
✅ All protected routes accessible
✅ User stored in localStorage

### Backend Check:
```bash
# Check server logs
# Should see signup creation
```

---

## ✅ Test Scenario 2: Email/Password Login

### Steps:
1. Click **"Logout"** in Navbar
2. You're redirected to login page
3. Fill in:
   ```
   Email: priya@example.com
   Password: SecurePass123!
   ```
4. Check "Remember me"
5. Click **"Sign In"**

### Expected Result:
✅ Successful login
✅ Redirected to Dashboard
✅ Navbar shows "Priya Sharma"
✅ Token stored in localStorage

### What Happens:
- Frontend sends POST to `/api/auth/login`
- Backend validates credentials
- Returns JWT token + user data
- Frontend stores both and redirects

---

## ✅ Test Scenario 3: Forgot Password Flow

### Steps:
1. On login page, click **"Forgot password?"**
2. Enter email: `priya@example.com`
3. Click **"Send OTP"**

**Step 1 Complete** ✅
- Check backend console for OTP code: `123456` (example)
- You'll see: "OTP sent to your email"

4. Enter the 6-digit code: `123456`
5. Click **"Verify OTP"**

**Step 2 Complete** ✅
- OTP verified message
- Timer shows 5-minute countdown

6. Enter new password: `NewSecurePass456!`
7. Confirm: `NewSecurePass456!`
8. Click **"Reset Password"**

**Step 3 Complete** ✅
- Success message
- Auto-redirects to login after 2 seconds

9. Login with new credentials:
   ```
   Email: priya@example.com
   Password: NewSecurePass456!
   ```

### Expected Result:
✅ All 3 steps of password reset complete
✅ Login with new password works
✅ Redirected to Dashboard

---

## ✅ Test Scenario 4: Google OAuth Login (Optional)

### Prerequisites:
- Valid Google Client ID in `frontend/.env`
- Internet connection

### Steps:
1. Go to login page: `http://localhost:3000/login`
2. Click **"Google"** button under the divider
3. Select your Google account
4. Grant permissions if prompted
5. Should auto-login

### Expected Result:
✅ Redirected to Dashboard
✅ Navbar shows Google account name
✅ Token stored in localStorage

---

## ✅ Test Scenario 5: Google OAuth Sign Up

### Prerequisites:
- Valid Google Client ID

### Steps:
1. Go to signup page
2. Select user type: **"Health Worker (ASHA)"**
3. Click **"Google"** button
4. Select/create Google account
5. Grant permissions

### Expected Result:
✅ Account created with Google data
✅ User type set to "Health Worker (ASHA)"
✅ Redirected to Dashboard

---

## ✅ Test Scenario 6: Session Persistence

### Steps:
1. Login and navigate to `/medicine-checker`
2. **Refresh the page** (F5)
3. Should still be logged in

### Expected Result:
✅ Page loads with user still logged in
✅ Navbar shows username
✅ No redirect to login

### How it Works:
- App checks localStorage on mount
- Finds token and user data
- Sets user state
- Protected routes load normally

---

## ✅ Test Scenario 7: Protected Routes

### Steps:
1. **While Logged Out**: Try to access `http://localhost:3000/`
2. Should redirect to `/login`

3. **While Logged In**: Can access:
   - `/` (Dashboard)
   - `/hospitals` (Hospital Finder)
   - `/chatbot` (Chatbot)
   - `/medicine-checker` (Medicine Checker)
   - `/report-analyzer` (Report Analyzer)
   - `/schemes` (Schemes)

### Expected Result:
✅ Non-logged-in users can only see login/signup/forgot-password
✅ Logged-in users can access all protected routes

---

## ✅ Test Scenario 8: Logout

### Steps:
1. While logged in, click **"Logout"** button in Navbar
2. Should redirect to login page

### What Happens:
- localStorage cleared
- user state set to null
- Redirected to /login

### Verify:
- Open DevTools → Application → LocalStorage
- `token` and `user` should be deleted

---

## ✅ Test Scenario 9: Invalid Credentials

### Steps:
1. On login page, enter:
   ```
   Email: nonexistent@test.com
   Password: WrongPassword
   ```
2. Click **"Sign In"**

### Expected Result:
✅ Error message: "Invalid email or password"
✅ NOT redirected
✅ Can retry

---

## ✅ Test Scenario 10: Password Validation

### On Signup Page:

1. **Test Weak Password**:
   - Enter: `123` (too short)
   - Password strength: **Red/Weak**
   - Cannot submit

2. **Test Strong Password**:
   - Enter: `SecurePass123!@`
   - Strength: **Green/Strong**
   - Can submit

3. **Test Mismatch**:
   - Password: `SecurePass123!`
   - Confirm: `DifferentPass123!`
   - Submit shows error: "Passwords do not match"

---

## 📊 API Testing with cURL

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123!",
    "userType": "mother",
    "phone": "+919999999999"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

### Request OTP
```bash
curl -X POST http://localhost:5000/api/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```

### Verify OTP
```bash
curl -X POST http://localhost:5000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "otp": "123456"}'
```

### Reset Password
```bash
curl -X POST http://localhost:5000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "otp": "123456",
    "newPassword": "NewPass456!"
  }'
```

---

## 🐛 Debugging Tips

### Issue: "Cannot find module @react-oauth/google"
```bash
cd frontend
npm install
npm run dev
```

### Issue: "Google login not working"
1. Check browser console for errors
2. Verify Client ID in frontend/.env
3. Check CORS settings on Google Console

### Issue: "OTP not showing"
1. Check backend console logs
2. OTP expires after 5 minutes
3. Can request new OTP by clicking "Resend OTP"

### Issue: "Protected route not working"
```bash
# Manually test by clearing localStorage
# Open DevTools → Application → LocalStorage
# Delete 'token' and 'user'
# Refresh - should redirect to login
```

### Issue: "Backend /api/auth routes not found"
1. Check backend server.js imports auth.js
2. Verify import { authRoutes } from './routes/auth.js'
3. Verify app.use('/api/auth', authRoutes)
4. Restart backend: `node server.js`

---

## 📈 Success Indicators

After setup, you should observe:

✅ **Frontend**
- Login, Signup, ForgotPassword pages load without errors
- Google OAuth button renders
- Password strength indicator works
- Form validation prevents invalid submissions
- Successful auth redirects to dashboard
- Protected routes require login

✅ **Backend**
- `/api/auth/login` returns JWT token
- `/api/auth/signup` creates users
- `/api/auth/request-otp` generates codes
- All endpoints return proper JSON responses

✅ **Integration**
- Frontend can post to backend
- Tokens stored in localStorage
- Logout clears data
- Session persists on refresh
- Nav shows user info

---

## 🎬 Demo Flow for Judges/Stakeholders

### Scenario: New User First-Time Login
1. Show landing page with login/signup options
2. Click signup
3. Fill in form as expecting mother
4. Show password strength indicator
5. Submit → Welcome to dashboard
6. Show all accessible features

### Scenario: Password Recovery
1. Go to login
2. Click "Forgot password?"
3. Enter email
4. Get OTP from console
5. Enter OTP → verify
6. Set new password
7. Login with new password

### Scenario: Google OAuth (if credentials available)
1. Click signup
2. Click Google button
3. Quick Google sign-in
4. Instant dashboard access

---

## ✨ Key Features Demonstrated

- ✅ Secure JWT authentication
- ✅ Google OAuth integration
- ✅ OTP-based password recovery
- ✅ Password strength validation
- ✅ Role-based user types
- ✅ Session persistence
- ✅ Protected routes
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states

---

## 🚀 Ready to Demo!

All authentication features are working. The system is ready for:
- Hackathon judging
- User testing
- Feature demonstration
- Production preparation (with security hardening)

**Start testing now at http://localhost:3000** 🎉
