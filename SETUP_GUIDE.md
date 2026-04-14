# 🚀 Setup & Run Guide

## Prerequisites
- Node.js 16+
- Python 3.9+
- npm or yarn

---

## 📋 QUICK START (3 Commands)

### 1️⃣ Terminal 1: Frontend
```bash
cd medinest-ai/frontend
npm install
npm run dev
```
✅ Runs on http://localhost:3000

### 2️⃣ Terminal 2: Backend
```bash
cd medinest-ai/backend
npm install
npm start
```
✅ Runs on http://localhost:5000

### 3️⃣ Terminal 3: AI Service
```bash
cd medinest-ai/ai-service
pip install -r requirements.txt
python main.py
```
✅ Runs on http://localhost:8000

---

## 🧪 Test the System

### Test AI Risk Prediction
```bash
curl -X POST http://localhost:8000/predict-risk \
  -H "Content-Type: application/json" \
  -d '{
    "age": 28,
    "hemoglobin": 10.2,
    "blood_pressure_systolic": 140,
    "blood_pressure_diastolic": 95,
    "bmi": 26.5,
    "trimester": 2
  }'
```

### Test Backend Health
```bash
curl http://localhost:5000/health
```

### Test Chatbot
```bash
curl -X POST http://localhost:8000/chatbot \
  -H "Content-Type: application/json" \
  -d '{"query": "Can I take aspirin during pregnancy?"}'
```

---

## 📁 Environment Files

Copy .env.example to .env and add your API keys:

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=your_key_here
VITE_GEMINI_API_KEY=your_key_here
```

### Backend (.env)
```
PORT=5000
AI_SERVICE_URL=http://localhost:8000
```

### AI Service (.env)
```
FASTAPI_PORT=8000
GOOGLE_VISION_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

---

## 🎯 Key Demo Flows

### 1. Dashboard Risk Assessment
- Go to http://localhost:3000
- See 3 sample patients with risk levels
- Click "Test AI" to call prediction service

### 2. Upload & Analyze Report
- Click "Upload Report" tab
- Upload sample PDF/image
- Get extracted health metrics

### 3. Find Hospitals
- See nearby hospitals with ratings
- Book appointments
- Get directions

### 4. Chatbot Health Q&A
- Ask health questions
- Get AI responses
- Supports Kannada + English (ready for integration)

### 5. Medicine Safety
- Upload prescription or type medicine name
- Get safety status
- Learn about dosage effects

### 6. Government Schemes
- Check eligibility
- Apply for benefits
- Track application status

---

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/hospitals/nearby | Get nearby hospitals |
| POST | /api/hospitals/:id/appointment | Book appointment |
| GET | /api/schemes | List schemes |
| POST | /api/schemes/eligibility-check | Check eligibility |
| POST | /api/predict/risk | AI risk prediction |
| POST | /api/reports/analyze | Analyze medical report |
| POST | /api/chatbot/message | Chat query |
| POST | /api/medicine/check | Check medicine safety |

---

## 🏆 Demo Talking Points

1. **AI Risk Prediction**: Input health data → Risk level + Alerts
2. **Report Analysis**: Upload PDF → Extract metrics automatically
3. **Maps Integration**: Find hospitals, specialists, pharmacies nearby
4. **Government Integration**: Track schemes & benefits
5. **Medicine Safety**: Unique feature - Check if drugs are safe during pregnancy
6. **Offline-First Design**: Works without internet (data syncs later)
7. **ASHA Worker Mode**: Separate dashboard for health workers
8. **Multilingual Support**: Kannada + English (+ extensible to more languages)

---

## 📊 Architecture

```
Frontend (React)
     ↓ HTTP
Backend (Node.js) ← -> AI Service (FastAPI)
     ↓                      ↓
Firebase/MongoDB    ML Models + OCR
```

---

## ⚡ Performance Tips

- Frontend build: `npm run build` (for production)
- Backend uses environment-based routing
- AI service scales independently
- Database queries optimized for quick lookups

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

**Python module not found?**
```bash
pip install --upgrade pip
pip install -r ai-service/requirements.txt
```

**CORS errors?**
- Make sure all 3 servers are running
- Check CORS in backend/server.js

**AI Service not responding?**
```bash
curl http://localhost:8000/health
```

---

## 🚀 Deployment Ready

**Frontend**: Vercel, Netlify  
**Backend**: Heroku, Railway, AWS EC2  
**AI Service**: Docker container  
**Database**: Firebase Firestore, MongoDB Atlas  

---

## 📞 Support

For issues or questions about the architecture, check:
1. Server health endpoints
2. Container logs
3. Environment variable configuration

---

**Built for hackathon victory 🔥🏆**
