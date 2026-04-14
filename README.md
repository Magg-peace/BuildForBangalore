# MediNest AI - Intelligent Healthcare Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue.svg)](https://github.com/Magg-peace/MediNest)
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Cloud-success.svg)](#deployment)

> **MediNest AI** is a comprehensive, AI-driven healthcare platform designed to provide accessible maternal and child health services with intelligent risk prediction, real-time assistance, and government scheme information for underserved communities.

## 🎯 Features

### Core Healthcare Services
- **🏥 Hospital Finder** - Intelligent hospital discovery with real-time location tracking, distance filtering, and specialized service search (Maternity, IVF, Gynecology, etc.)
- **💊 Medicine Checker** - Safety information for medicines during pregnancy and childhood with interaction warnings
- **📊 Report Analyzer** - AI-powered health report analysis with metric extraction and personalized recommendations
- **🤖 Health Chatbot** - Google Gemini-powered AI assistant with real-time responses for pregnancy, nutrition, and child health questions
- **💰 Government Schemes Finder** - Comprehensive database of maternal and child welfare schemes with eligibility checking and application guidance
- **📈 Dashboard** - Critical alerts panel, health metrics tracking, and personalized health insights
- **👩‍⚕️ ASHA Worker Mode** - Specialized interface for community health workers with patient visit tracking and performance metrics

### Advanced Capabilities
- **🎯 AI Risk Predictions** - Machine learning models identifying high-risk pregnancies and maternal complications
- **🗺️ Real-Time Location Tracking** - GPS-based hospital recommendations with accuracy indicators
- **🔐 Secure Authentication** - Email/password authentication with Google OAuth support
- **📱 Responsive Design** - Optimized for mobile, tablet, and desktop viewing
- **🌐 Multi-Language Ready** - Foundation for multi-language support

## 🏗️ Technology Stack

**Frontend**
- React 18.2 with Vite 4.1
- Tailwind CSS for styling
- Axios for HTTP requests
- Google Maps & Gemini APIs
- Custom SVG-based interactive maps

**Backend**
- Node.js + Express.js
- MySQL 2 database
- JWT authentication with bcryptjs
- Multer for file uploads
- CORS enabled for cross-origin requests

**AI/ML Services**
- Google Gemini 1.5 Flash API (Real-time text generation)
- Python ML services for risk prediction
- Cloud-based deployments

## 📂 Project Structure

```
medinest-ai/
├── frontend/                      # React Vite application
│   ├── src/
│   │   ├── pages/                 # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── HospitalFinder.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── ReportAnalyzer.jsx
│   │   │   ├── SchemeChecker.jsx
│   │   │   ├── MedicineChecker.jsx
│   │   │   ├── ASHAWorker.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   └── LandingPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── backend/                       # Express.js API server
│   ├── routes/
│   │   ├── auth.js
│   │   ├── hospitals-real.js
│   │   ├── schemes.js
│   │   ├── chatbot.js
│   │   ├── medicine.js
│   │   ├── reports.js
│   │   └── prediction.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── schemas.js
│   ├── config/
│   │   └── database.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── ai-service/                    # Python ML service
│   ├── main.py
│   ├── models/
│   ├── requirements.txt
│   └── config.py
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+ (for AI services)
- MySQL 8.0+
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Magg-peace/MediNest.git
cd MediNest
git checkout version1
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

4. **Configure Environment Variables**

**backend/.env**
```env
PORT=5000
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=medinest_db
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

**frontend/.env**
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_PROJECT_ID=your_firebase_project
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

5. **Start Development Servers**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
# Application opens on http://localhost:3000
```

## 💻 Key Features

### 🏥 Hospital Finder
- 12 verified Bangalore hospitals with real data
- Service-based filtering (Maternity, IVF, Delivery, NICU, Gynecology)
- Real-time GPS tracking with accuracy indicators
- Interactive SVG-based hospital maps
- Distance-based sorting using Haversine formula

### 🤖 Health Chatbot (Google Gemini AI)
- Real-time AI-generated responses
- Local knowledge base with 100+ Q&A pairs
- Healthcare-focused context for medical accuracy
- Category filtering (Pregnancy, Nutrition, Child Health, Wellness)

### 📊 Report Analyzer
- File upload support (PDF, JPG, PNG up to 5MB)
- Health metric extraction and analysis
- Risk assessment (Low/Moderate/High)
- Personalized recommendations
- Report history tracking

### 💰 Government Schemes Finder
- 10+ national welfare schemes
- State-based filtering
- Interactive eligibility checker
- Application guidance with links

### 👩‍⚕️ ASHA Worker Dashboard
- Daily patient visit schedule
- Risk-based prioritization
- Visit completion tracking
- Performance metrics and incentives

## 🔐 Security

- JWT-based authentication
- Password hashing with bcryptjs
- CORS protection
- Environment variable protection
- File validate and size limits

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password

### Hospital Services
- `GET /api/hospitals/nearby` - Find nearby hospitals
- `GET /api/hospitals/:id` - Hospital details
- `POST /api/hospitals/:id/appointment` - Book appointment

### Health & Reports
- `POST /api/reports/analyze` - Analyze health report
- `GET /api/chartbot` - Chat with AI assistant
- `GET /api/medicine` - Medicine safety info

### Government Services
- `GET /api/schemes` - List government schemes
- `POST /api/schemes/:id/apply` - Apply for scheme

### Risk Prediction
- `POST /api/predict` - AI risk assessment

## 📱 Deployment

### Frontend
```bash
npm run build
# Deploy 'dist/' to Vercel, Netlify, AWS S3
```

### Backend
```bash
npm install --production
npm start
# Deploy to Railway, Render, Heroku, AWS EC2
```

### Recommended Services
- **Frontend**: Vercel, Netlify, AWS CloudFront
- **Backend**: Railway, Render, AWS EC2
- **Database**: AWS RDS, DigitalOcean
- **AI APIs**: Google Cloud, Anthropic

## 🧪 Testing

### Sample Credentials
```
Email: test@example.com
Password: Test@1234
```

### Test Features
1. Hospital Search - Filter by "IVF" or "Pregnancy Care"
2. Chatbot - Ask "What should I eat during pregnancy?"
3. Report Upload - Try sample reports in analyzer
4. ASHA Mode - Mark patient visits as complete
5. Schemes - Filter by different states

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

## 📞 Support

- **GitHub Issues** - Report bugs and request features
- **Documentation** - Check individual guides in project
- **Email** - Contact through GitHub

## 🙏 Acknowledgments

- Google Gemini AI for intelligent chatbot
- React & Vite for modern frontend
- Express.js for robust backend
- Tailwind CSS for beautiful UI
- MySQL for reliable database
- All healthcare professionals for domain expertise

## 🎯 Live Demo

Visit the application at: [http://localhost:3000](http://localhost:3000) (after running locally)

---

**Built with ❤️ for maternal and child healthcare**

Version 1.0.0 | Last Updated: April 2026
