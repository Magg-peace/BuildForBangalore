# 🚀 Quick Start Guide - MediNest AI

> **TL;DR**: Use email/password login to get started immediately!

## 📱 Access the Application

**Frontend**: http://localhost:3000  
**Backend API**: http://localhost:5000

---

## 🔐 Login Credentials

### Primary Test Account
```
Email: test@example.com
Password: Test@1234
```

### Alternative Account
```
Email: meghanas@gmail.com
Password: Password@123
```

---

## ✅ What to Test First

### 1. **Login** (★★★ Priority)
- [ ] Go to http://localhost:3000
- [ ] Enter email and password
- [ ] Click "Sign In"
- [ ] Expected: Redirected to Dashboard

### 2. **Hospital Finder** (★★★ Key Feature)
- [ ] Click "Find Hospitals" in navbar
- [ ] You should see **12 Bangalore hospitals** displayed
- [ ] Try filters:
  - [ ] Distance: Slide to 50km
  - [ ] Area: Select "Central Bangalore"
  - [ ] Type: Select "Government"
  - [ ] Services: Select "IVF" (1-2 hospitals should show)
- [ ] Expected: Hospitals filter correctly by each criterion

### 3. **Chatbot** (★★★ AI Feature)
- [ ] Click "Chat" in navbar
- [ ] Ask: "What should I eat during pregnancy?"
- [ ] Expected: Get real-time AI response from Google Gemini
- [ ] Try more questions about pregnancy, nutrition, child health

### 4. **Report Analyzer** (★★ Feature)
- [ ] Click "Upload Report"
- [ ] Click "Try Sample Data" buttons
- [ ] Expected: See sample health report analysis

### 5. **Government Schemes** (★★ Feature)
- [ ] Click "Schemes"
- [ ] Select different states from dropdown
- [ ] Expected: Schemes filtered by state

### 6. **ASHA Worker Mode** (★ Feature)
- [ ] Click "ASHA Mode" in navbar
- [ ] View patient schedule
- [ ] Click "✅ Mark Done" on a patient
- [ ] Expected: Patient moves to "Completed" tab

### 7. **User Profile** (★ Feature)
- [ ] Click profile icon in top-right
- [ ] Update name, medical history, family members
- [ ] Expected: Changes save successfully

### 8. **Medicine Checker** (★ Feature)
- [ ] Click "Medicine Check"
- [ ] Search for a medicine
- [ ] Expected: Get safety information

---

## 🎯 Most Important: Hospital Finder

This is the **showcase feature**:

1. Go to "Find Hospitals"
2. Allow location permission (or use default Bangalore)
3. You should see **12 hospitals** with:
   - Real names (Fortis, Apollo, Manipal, etc.)
   - Distance from you
   - Rating and services
   - Call & booking buttons

4. **Test Filtering**:
   - **By Service**: Select "IVF" → Only 1-2 hospitals show ✓
   - **By Area**: Select "Central" → Only central hospitals ✓
   - **By Distance**: Slide to 10km → Fewer hospitals ✓
   - **By Type**: Select "Private" → Only private hospitals ✓

---

## 🤖 Second Important: Chatbot with AI

1. Click "Chat"
2. Ask any health question:
   - "What should I eat during pregnancy?"
   - "Is exercise safe during pregnancy?"
   - "When do babies start teething?"
3. Expected: **Real-time AI responses** from Google Gemini API

---

## 📊 Demo Flow (for Judges/Investors)

**Time: 2-3 minutes**

1. **Login** (20 sec)
   - Email/password login

2. **Hospital Finder** (1 min)
   - Show all 12 hospitals
   - Filter by IVF → Show 1-2 hospitals
   - Show maps and distance calculation

3. **Chatbot** (30 sec)
   - Ask health question
   - Show real AI response

4. **Report Analyzer** (30 sec)
   - Upload sample report
   - Show analysis results

5. **ASHA Mode** (20 sec)
   - Show patient schedule
   - Mark visit complete
   - Show performance metrics

---

## 🛠️ If Something's Not Working

### Issue: Can't login
**Solution**: Check backend is running
```bash
curl http://localhost:5000/health
# Should return: "Server is running ✅"
```

### Issue: Hospital Finder shows no hospitals
**Solution**: Restart frontend
```bash
# Press Ctrl+C in frontend terminal
npm run dev
# Refresh browser
```

### Issue: Chatbot not responding
**Solution**: Check Gemini API key in `.env`
```env
VITE_GEMINI_API_KEY=your_actual_key_here
```

### Issue: Google login button showing errors
**Solution**: This is NORMAL on localhost! Use email/password instead.

---

## 📋 Environment Variables Checklist

### Frontend (.env)
- [ ] `VITE_API_BASE_URL=http://localhost:5000` ✓
- [ ] `VITE_GEMINI_API_KEY=your_key` (check if provided)
- [ ] Other keys optional for demo

### Backend (.env)
- [ ] `PORT=5000` ✓
- [ ] `MYSQL_HOST=localhost` ✓
- [ ] `MYSQL_USER=root` ✓
- [ ] `MYSQL_DATABASE=medinest_db` ✓

---

## 🚀 Development Servers Status

Check if servers are running:

```bash
# Terminal 1 - Backend
cd backend
npm run dev
# Should show: "🚀 Running on http://localhost:5000"

# Terminal 2 - Frontend
cd frontend
npm run dev
# Should show: "Local: http://localhost:3000"
```

---

## 📱 Features Summary

| Feature | Status | How to Test |
|---------|--------|------------|
| 🏥 Hospital Finder | ✅ Working | Go to "Find Hospitals" |
| 🤖 Chatbot (AI) | ✅ Working | Click "Chat" |
| 📊 Report Analyzer | ✅ Working | Click "Upload Report" |
| 💰 Schemes Finder | ✅ Working | Click "Schemes" |
| 👩‍⚕️ ASHA Mode | ✅ Working | Click "ASHA Mode" |
| 📈 Dashboard | ✅ Working | Default page after login |
| 💊 Medicine Checker | ✅ Working | Click "Medicine Check" |
| 👤 User Profile | ✅ Working | Click profile icon |
| 🔐 Email/Password | ✅ Working | Login page |
| 🔐 Google OAuth | ⚠️ Localhost | Use email/password instead |

---

## 💡 Pro Tips

1. **Use Chrome/Firefox**: Best compatibility
2. **Allow Location**: Lets Hospital Finder show your distance to hospitals
3. **Check Console**: F12 for any errors (expected CORS warnings on localhost)
4. **Sample Data**: All report analyzer buttons have sample data
5. **API Docs**: Visit http://localhost:5000/health for API info

---

## 🎉 You're All Set!

Just refresh your browser and you should see:
- ✅ Login page (no Google errors)
- ✅ Hospital Finder with 12 hospitals
- ✅ Chatbot with AI responses
- ✅ All other features working

**Questions?** Check GOOGLE_OAUTH_SETUP.md for more details.

---

**Made with ❤️ for healthcare**
