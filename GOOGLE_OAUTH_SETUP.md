# Google OAuth Setup Guide for MediNest

## Current Status

The MediNest application is fully functional with **email/password authentication**. Google OAuth is optional but requires proper configuration in Google Cloud Console for production.

## ⚠️ Localhost Development (Current)

You may see CORS errors on localhost when trying to use Google Sign-In:
- ❌ `Cross-Origin-Opener-Policy policy would block...`
- ❌ `The given origin is not allowed for the given client ID`

**This is normal and expected** for localhost development. Use **email/password login** instead.

### Sample Credentials for Testing
```
Email: test@example.com
Password: Test@1234
```

---

## ✅ Production Setup (Google Cloud Console)

### Step 1: Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. Choose **Web Application**

### Step 2: Configure Authorized Redirect URIs

In the OAuth 2.0 Client ID settings, add:

**For Localhost Development (Optional)**
```
http://localhost:3000
http://127.0.0.1:3000
```

**For Production (Required)**
```
https://yourdomain.com
https://www.yourdomain.com
https://app.yourdomain.com
```

### Step 3: Set Authorized JavaScript Origins

Add these origins:

**For Localhost**
```
http://localhost:3000
http://127.0.0.1:3000
```

**For Production**
```
https://yourdomain.com
https://www.yourdomain.com
```

### Step 4: Copy Client ID

1. Download the JSON credentials or copy the **Client ID**
2. Add to `.env` file:

```env
VITE_GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
```

---

## 🔧 Configuration Files

### frontend/.env
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID.apps.googleusercontent.com
VITE_GEMINI_API_KEY=your_gemini_key
VITE_GOOGLE_MAPS_API_KEY=your_maps_key
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_PROJECT_ID=your_firebase_project
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

### backend/.env
```env
PORT=5000
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=medinest_db
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

---

## 🚀 Troubleshooting

### Error: "The given origin is not allowed for the given client ID"

**Solution**: Add your domain to **Authorized JavaScript Origins** in Google Cloud Console

### Error: "Cross-Origin-Opener-Policy policy would block..."

**Solution**: This is a security feature on localhost. Use email/password login for local development.

### Google Sign-In Button Not Showing

**Solution**: Ensure `VITE_GOOGLE_CLIENT_ID` is set in `.env` file

### Multiple GSI Initialize Warnings

**Solution**: Already fixed in the code. The GSI (Google Sign-In) initializes only once per page load.

---

## 📱 Email/Password Authentication (Working ✅)

The application uses JWT-based email/password authentication which is **fully functional** on localhost.

### Login Flow
1. User enters email and password
2. Backend validates against database
3. JWT token generated and returned
4. Token stored in localStorage
5. Token included in all API requests

### Test Credentials
```
Email: test@example.com
Password: Test@1234
```

---

## 🔐 Security Notes

- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens expire (configurable)
- ✅ CORS properly configured for localhost:3000 and localhost:5000
- ✅ Environment variables protected
- ✅ API authentication required for protected routes

---

## 📞 Need Help?

1. **Google OAuth Issues**: Check [Google Identity Documentation](https://developers.google.com/identity/gsi/web)
2. **CORS Issues**: Verify domain in Google Cloud Console
3. **Email Login Not Working**: Check backend is running on port 5000
4. **Database Connection**: Verify MySQL is running and credentials are correct

---

## ✨ What's Working Now

✅ Email/Password Login  
✅ User Registration  
✅ User Profile Management  
✅ Hospital Finder  
✅ Chatbot (Gemini AI)  
✅ Report Analyzer  
✅ Medicine Checker  
✅ Government Schemes  
✅ ASHA Worker Mode  
✅ Dashboard & Alerts  

**Google OAuth**: Not required for functionality

---

**For development, use email/password login. Configure Google OAuth in Google Cloud Console for production.**

Last Updated: April 14, 2026
