# ⚕️ MediNest: Bridging the Maternal Healthcare Gap

**MediNest** is a cutting-edge healthcare ecosystem designed to empower expectant mothers and ASHA (Accredited Social Health Activists) workers in Karnataka. By leveraging advanced AI and voice technology, MediNest simplifies pregnancy tracking, risk assessment, and healthcare coordination in both **English and Kannada**.

---

## 🌟 Vision
In many regions, linguistic and technological barriers prevent expectant mothers from receiving timely care. MediNest removes these barriers through a **voice-first, multi-language platform** that feels personal, accessible, and protective.

---

## 🚀 Key Features

### 🤱 For Expectant Mothers
- **AI Health Assistant**: A specialized chatbot (powered by Gemini) trained on maternal and child health rules.
- **Voice-Powered Registration**: Register symptoms and details via a simple automated phone call (Omnidimension AI integration).
- **Medical Report Analyzer**: Upload lab reports to get an instant, easy-to-understand breakdown of health metrics.
- **Personalized Dashboard**: Track pregnancy weeks, trimester milestones, and vital signs (Hb levels, Blood Pressure, Weight).
- **Emergency Protocol**: One-tap access to ambulance services (108), ASHA workers, and location sharing.
- **Localized Diet Plans**: Nutrition advice focusing on traditional superfoods like Ragi and Palak.

### 👩‍⚕️ For ASHA Workers
- **Patient Management**: Centralized dashboard to track assigned mothers and their health risks.
- **Visit Planning**: Automated schedules for home visits and checkups.
- **Route Optimization**: Integrated maps to plan the most efficient route for daily community visits.
- **Voice Dashboard**: Real-time updates on patients who registered via the AI voice service.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion (for premium animations).
- **Backend**: FastAPI (Python), Uvicorn.
- **Database**: MySQL (hosted locally/remotely).
- **AI Services**: 
  - **Google Gemini API**: For chatbot intelligence and medical report analysis.
  - **Omnidimension API**: For automated AI voice calls and symptom gathering.
- **Localization**: Custom i18n framework for seamless English and Kannada transition.

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js & npm
- Python 3.10+
- MySQL Server
- Ngrok (for backend tunneling)

### Backend Setup
1. Navigate to `/ai-service`.
2. Install dependencies: `pip install -r requirements.txt`.
3. Create a `.env` file with your `GEMINI_API_KEY`, `OMNIDIMENSION_API_KEY`, and Database credentials.
4. Run the server: `python main.py`.

### Frontend Setup
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`.
3. Run the dev server: `npm run dev`.

---

## 🏆 Build For Bangalore
Developed with ❤️ for the **Build For Bangalore** competition, focusing on creating scalable, high-impact social solutions for the community.

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
