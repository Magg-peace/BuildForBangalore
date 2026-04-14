# Architecture & Technical Deep Dive

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface Layer                 │
│  React.js (Dashboard, Forms, Maps, Chat)                │
│  Tailwind CSS Styling                                   │
│  Responsive Design (Web + Mobile)                       │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/REST
┌────────────────────▼────────────────────────────────────┐
│              API Gateway Layer (Backend)                │
│  Node.js + Express.js Server                            │
│  Rate limiting, Auth, Request validation                │
│  CORS, Error handling                                   │
└────┬──────────────┬──────────┬─────────┬──────────────┬─┘
     │              │          │         │              │
     ▼              ▼          ▼         ▼              ▼
┌─────────┐  ┌──────────┐  ┌────────┐ ┌─────────┐  ┌──────────┐
│Hospital │  │Schemes   │  │Predict │ │Report   │  │Medicine  │
│Routes   │  │Routes    │  │Routes  │ │Routes   │  │Routes    │
└────┬────┘  └────┬─────┘  └───┬────┘ └────┬────┘  └────┬─────┘
     │            │            │           │            │
     └────────────┼────────────┼───────────┼────────────┘
                  │
        ┌─────────▼──────────┐
        │  ML/AI Service     │
        │  FastAPI + Python  │
        │                    │
        │ • Risk Prediction  │
        │ • OCR (Reports)    │
        │ • Chatbot          │
        │ • Medicine Check   │
        └─────────┬──────────┘
                  │
        ┌─────────▼──────────────┐
        │   Data Layer           │
        │  Firebase/MongoDB      │
        │  - User profiles       │
        │  - Health records      │
        │  - Reports             │
        │  - Appointments        │
        └────────────────────────┘

        External APIs:
        • Google Maps (Hospital location)
        • Gemini/OpenAI (Chatbot)
        • Google Vision (OCR)
```

---

## 📂 Project Structure & Files

```
medinest-ai/
│
├── 📄 README.md                      # Project overview
├── 📄 PITCH_DECK.md                  # Hackathon pitch
├── 📄 SETUP_GUIDE.md                 # Setup instructions
├── 📄 ARCHITECTURE.md                # This file
├── 📄 .gitignore                     # Git ignore rules
├── 🔧 setup.sh / setup.bat           # Auto setup scripts
│
├── 📁 frontend/                      # React Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx         # Risk assessment dashboard
│   │   │   ├── ReportAnalyzer.jsx    # PDF upload & analysis
│   │   │   ├── HospitalFinder.jsx    # Map & hospital search
│   │   │   ├── Chatbot.jsx           # AI chat interface
│   │   │   ├── SchemeChecker.jsx     # Government schemes
│   │   │   └── MedicineChecker.jsx   # Medicine safety
│   │   ├── assets/                   # Images, icons
│   │   ├── App.jsx                   # Root component
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Tailwind styles
│   │
│   ├── index.html                    # HTML template
│   ├── vite.config.js                # Vite config
│   ├── tailwind.config.js            # Tailwind config
│   ├── postcss.config.js             # PostCSS config
│   ├── package.json                  # Dependencies
│   └── .env.example                  # Env template
│
├── 📁 backend/                       # Node.js API Server
│   ├── routes/
│   │   ├── hospitals.js              # Hospital queries & bookings
│   │   ├── schemes.js                # Government schemes
│   │   ├── prediction.js             # AI risk prediction
│   │   ├── reports.js                # Report uploads & analysis
│   │   ├── chatbot.js                # Chatbot queries
│   │   └── medicine.js               # Medicine safety checks
│   │
│   ├── models/                       # Data models (future)
│   ├── middleware/                   # Auth, validation (future)
│   ├── server.js                     # Express server entry
│   ├── package.json                  # Dependencies
│   └── .env.example                  # Env template
│
└── 📁 ai-service/                    # Python ML Service
    ├── models/
    │   ├── risk_predictor.py         # Risk prediction model
    │   └── medicine_checker.py       # Medicine safety rules
    │
    ├── data/
    │   ├── training_data.csv         # Sample training data
    │   └── medicine_database.json    # Medicine safety DB
    │
    ├── main.py                       # FastAPI app entry
    ├── requirements.txt              # Python dependencies
    └── .env.example                  # Env template
```

---

## 🔌 API Endpoints

### Hospital API
```
GET  /api/hospitals/nearby?latitude=X&longitude=Y&radius=10
     → Find nearby hospitals

GET  /api/hospitals/:id
     → Get hospital details

POST /api/hospitals/:id/appointment
     → Book appointment
     Payload: {patientName, email, phone, appointmentDate, reason}
```

### Schemes API
```
GET  /api/schemes
     → List all government schemes

GET  /api/schemes/:id
     → Get scheme details

POST /api/schemes/eligibility-check
     → Check if eligible
     Payload: {schemeId, age, category, income}

POST /api/schemes/:id/apply
     → Apply for scheme
```

### Prediction API
```
POST /api/predict/risk
     → Get risk assessment
     Payload: {age, hemoglobin, blood_pressure_systolic, blood_pressure_diastolic, bmi, trimester}

POST /api/predict/batch-risk
     → Batch predict multiple patients
```

### Report Analysis API
```
POST /api/reports/analyze
     → Upload & analyze report
     Form-data: file

POST /api/reports/batch-analyze
     → Analyze multiple reports
```

### Chatbot API
```
POST /api/chatbot/message
     → Send chat message
     Payload: {query, language}

GET  /api/chatbot/suggestions
     → Get suggested questions
```

### Medicine API
```
POST /api/medicine/check
     → Check medicine safety
     Payload: {medicineName, dosage, trimester, allergies}

POST /api/medicine/batch-check
     → Check multiple medicines

GET  /api/medicine/database
     → Get medicine database
```

---

## 🧠 AI Service Details

### 1. Risk Prediction Model
```python
# Input Features:
- Age
- Hemoglobin level
- Blood pressure (systolic & diastolic)
- BMI
- Trimester (for pregnancy)
- Previous medical conditions

# Output:
- Risk Level: LOW / MODERATE / HIGH / CRITICAL
- Risk Score: 0-100
- Health Alerts: List of detected risks
- Recommended Actions: What to do next
- Follow-up Timing: When to check again
```

### 2. Report Analysis (OCR)
```python
# Process:
1. Receive PDF/Image
2. Use Tesseract or Google Vision API
3. Extract text from medical report
4. Parse health metrics:
   - Hemoglobin
   - Blood pressure
   - Glucose level
   - Platelets
   - Test date
5. Validate values
6. Return structured data
```

### 3. Medicine Safety Checker
```python
# Logic:
1. Lookup medicine in safety database
2. Check pregnancy status/trimester
3. Verify against contraindications
4. Check for allergies
5. Return:
   - Safety status (SAFE/CAUTION/CONSULT)
   - Dosage recommendations
   - Trimester safety info
   - Risk factors
```

### 4. Chatbot
```python
# Features:
- Intent recognition
- Health knowledge base
- Multilingual support (English, Kannada)
- Response generation
- Context awareness
```

---

## 🔐 Security & Best Practices

### Frontend Security
- Input validation (forms)
- XSS protection (React escaping)
- HTTPS only (in production)
- Secure cookie handling

### Backend Security
- JWT authentication (future)
- Rate limiting
- Input validation
- SQL injection prevention
- CORS properly configured

### Data Privacy
- No PII in logs
- Encrypted data transmission
- Secure storage (Firebase rules)
- GDPR compliance ready

---

## 🚀 Deployment Strategy

### Frontend Deployment
```bash
# Build
npm run build

# Deploy to Vercel
vercel deploy
```

### Backend Deployment
```bash
# Containerize
docker build -t medinest-backend .

# Deploy to Railway/Heroku
railway up
```

### AI Service Deployment
```bash
# Containerize
docker build -f Dockerfile.ai -t medinest-ai .

# Deploy to Google Cloud Run
gcloud run deploy medinest-ai --image gcr.io/project/medinest-ai
```

---

## 📊 Database Schema (Firebase Firestore)

```
users/
  {userId}/
    - email
    - name
    - dob
    - phone
    - location
    - userType (mother/worker/doctor)

patients/
  {patientId}/
    - userId
    - riskLevel
    - lastCheckup
    - healthMetrics
    - assignedWorker

healthRecords/
  {recordId}/
    - patientId
    - date
    - hemoglobin
    - bloodPressure
    - symptoms
    - doctorNotes

appointments/
  {appointmentId}/
    - patientId
    - hospitalId
    - date
    - status
    - notes

applications/
  {appId}/
    - patientId
    - schemeId
    - status
    - documents
```

---

## ⚡ Performance Optimization

### Frontend
- Code splitting with React lazy()
- Image optimization
- Gzip compression
- CDN delivery (Vercel)
- Caching strategies

### Backend
- Connection pooling
- Query optimization
- Caching common results
- Load balancing

### AI Service
- Model quantization
- Batch processing
- GPU acceleration (optional)
- Inference optimization

---

## 🔄 CI/CD Pipeline (Future)

```
GitHub Push
    ↓
GitHub Actions
    ├─ Run tests
    ├─ Lint code
    ├─ Build frontend
    ├─ Build backend
    └─ Build AI service
    ↓
Deploy to Staging
    ↓
Run integration tests
    ↓
Deploy to Production
```

---

## 📈 Scalability

### Horizontal Scaling
- Multiple backend instances
- Load balancer (AWS ELB)
- Database replication
- CDN for static assets

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Cache layer (Redis)
- DB sharding if needed

### Expected Capacity
- 10K concurrent users
- 100K requests/hour
- 1TB data storage (year 1)

---

## 🧪 Testing Strategy

### Unit Tests
- Component tests (React Testing Library)
- API tests (Jest)
- Python model tests

### Integration Tests
- End-to-end flows
- API integration
- Database operations

### Performance Tests
- Load testing (k6)
- Latency monitoring
- Error rate tracking

---

## 📚 Key Technologies

| Technology | Purpose | Version |
|------------|---------|---------|
| React | UI framework | 18.2+ |
| Tailwind CSS | Styling | 3.2+ |
| Vite | Build tool | 4.1+ |
| Node.js | Backend runtime | 16+ |
| Express | Web framework | 4.18+ |
| Python | ML language | 3.9+ |
| FastAPI | AI service | 0.104+ |
| Scikit-learn | ML models | 1.3+ |
| Firebase | Database | Latest |
| Axios | HTTP client | 1.3+ |

---

**Architecture designed for growth. Built for impact.** 🚀
