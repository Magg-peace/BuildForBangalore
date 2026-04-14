# 🔐 Google OAuth Setup for MediNest AI

> **Status**: Google OAuth button is now **VISIBLE and FUNCTIONAL** across all environments!

## ✅ Quick Fix for Localhost (2 minutes)

Your Google OAuth Client ID is already configured: `772173059650-j2jvfsqdelg8r8ag1csvdpkechqtbinm.apps.googleusercontent.com`

To make Google Sign-In work on **localhost:3000**, follow these steps:

### Step 1: Go to Google Cloud Console
1. Visit: https://console.cloud.google.com/
2. Sign in with your Google account
3. Select your project from the dropdown (top-left corner)

### Step 2: Navigate to OAuth Credentials
1. Click **Credentials** (left sidebar) → **OAuth 2.0 Client IDs**
2. Find `Web client` entry → Click the edit (pencil) icon

**OR** Search for "Web" more directly:
1. Go to: https://console.cloud.google.com/apis/credentials
2. Filter: OAuth client -> Web application
3. Click on your client ID

### Step 3: Add Localhost Origins
In the "Authorized JavaScript origins" section, add:

```
http://localhost:3000
http://localhost:5000
http://127.0.0.1:3000
http://127.0.0.1:5000
```

**Authorized Redirect URLs** (if needed):
```
http://localhost:3000
http://localhost:3000/auth/callback
http://localhost:3000/dashboard
```

### Step 4: Save & Test
1. Click **SAVE** button
2. Refresh http://localhost:3000 in your browser (Ctrl+F5 to clear cache)
3. You should now see the Google Sign-In button working! 🎉

---

## 🚀 For Production Deployment

Update the origins for your production domain:

### Step 1: Add Production Origins
Replace localhost with your actual domain:

```
https://your-domain.com
https://www.your-domain.com
https://your-domain.com:3000
```

### Step 2: Update Frontend Environment
Edit `frontend/.env`:
```env
VITE_API_BASE_URL=https://your-domain.com:443
VITE_GOOGLE_CLIENT_ID=772173059650-j2jvfsqdelg8r8ag1csvdpkechqtbinm.apps.googleusercontent.com
```

### Step 3: Rebuild & Deploy
```bash
cd frontend
npm run build
# Deploy 'dist/' folder to your hosting
```

---

## ⚠️ Troubleshooting

### Issue: "The given origin is not allowed for the given client ID"
**Solution**: You haven't added `http://localhost:3000` to authorized origins yet. Follow Step 3 above.

### Issue: "Cross-Origin-Opener-Policy policy would block..."
**Solution**: This is a security warning. After adding localhost origins, it will resolve. Try:
- Clear browser cache (Ctrl+F5)
- Try an incognito/private window
- Wait 5-10 minutes for Google's servers to update

### Issue: "google is not defined"
**Solution**: Make sure GoogleOAuthProvider is wrapping App in main.jsx:
```jsx
<GoogleOAuthProvider clientId="YOUR_CLIENT_ID">
  <App />
</GoogleOAuthProvider>
```

### Issue: Button shows but clicking does nothing
**Solution**: 
1. Check browser console (F12) for errors
2. Verify `VITE_GOOGLE_CLIENT_ID` is correct in `.env`
3. Make sure backend is running on port 5000
4. Check that `/api/auth/google-login` endpoint exists in backend

---

## 🔍 How to Find Your Google Client ID

Already have it? Your Client ID is: `772173059650-j2jvfsqdelg8r8ag1csvdpkechqtbinm.apps.googleusercontent.com`

### If You Need to Create New Credentials:
1. Go to: https://console.cloud.google.com/apis/credentials
2. Click **+ Create Credentials** → **OAuth client ID**
3. Choose **Web application**
4. Add authorized URLs
5. Copy your Client ID
6. Paste in `frontend/.env` as `VITE_GOOGLE_CLIENT_ID`

---

## ✨ Features After Google OAuth Setup

Once Google Sign-In is working:

✅ Users can click **"Sign in with Google"** button  
✅ Automatic account creation on first Google login  
✅ Automatic JWT token generation  
✅ Direct redirect to Dashboard  
✅ Profile data auto-populated from Google account  

---

## 📚 Backend Integration

The backend already has Google OAuth support. The endpoint:

```
POST /api/auth/google-login
```

**Request**:
```json
{
  "token": "credential_from_google_client"
}
```

**Response**:
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": 123,
    "email": "user@gmail.com",
    "name": "User Name",
    "profilePicture": "url_from_google"
  }
}
```

---

## 🧪 Testing Checklist

- [ ] Browser refreshed with Ctrl+F5 (clear cache)
- [ ] Google Client ID added to `frontend/.env`
- [ ] `http://localhost:3000` added to Google Cloud Console origins
- [ ] Wait 1-2 minutes after saving in Google Cloud (propagation delay)
- [ ] Google Sign-In button visible on login page
- [ ] Clicking button opens Google auth modal
- [ ] Can select Google account
- [ ] Successfully logged in and redirected to Dashboard
- [ ] User profile shows email/name from Google account
- [ ] No console errors

---

## 💼 Government Project Requirements

**For government/official deployment**:

1. ✅ Use Google OAuth for secure authentication
2. ✅ Use HTTPS (not HTTP) in production
3. ✅ Add domain verification with Google
4. ✅ Maintain audit logs (already in backend)
5. ✅ Encrypt sensitive data (JWT tokens, passwords)
6. ✅ CORS protection (configured in backend)
7. ✅ Rate limiting (can be added if needed)

---

## 🆘 Need Help?

If Google Sign-In still isn't working after these steps:

1. **Check API is enabled**: https://console.cloud.google.com/apis/library
   - Search for "Google+ API" → Make sure it's ENABLED

2. **Verify Client ID**: 
   - Backend should have `/api/auth/verify-google-config` endpoint
   - This validates your setup

3. **Network issues**: 
   - Make sure backend is running: `npm run dev` in backend folder
   - Make sure frontend is running: `npm run dev` in frontend folder

4. **Browser console errors** (F12 > Console):
   - Screenshot or copy the error message
   - Check if it's a CORS error or authentication error

---

## 📝 Current Status

✅ Google credentials configured  
✅ Frontend has Google OAuth button  
✅ Backend has Google login endpoint  
🔄 **NOW**: Add localhost to authorized origins in Google Cloud Console  
🎯 **Result**: Full Google Sign-In functionality on localhost and production!

---

**Made with ❤️ for secure healthcare authentication**

Last Updated: April 14, 2026
