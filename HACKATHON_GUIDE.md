# MediNest: AI Decision Support for ASHA Workers 🚀

## 🏆 Hackathon Winning Strategy
We transformed a basic health app into a **Decision Support System**. Instead of just showing data, MediNest tells ASHA workers **what to do next**.

### 🔥 Core Features (70% Focus)
1.  **ASHA Decision Dashboard**:
    *   **Real-time Risk Overview**: High/Medium/Low risk counts at a glance.
    *   **Sticky Alert Bar**: Immediate notification for critical cases.
    *   **AI Generate Plan**: One-click generation of the most critical visits for today.
2.  **Optimized Visit Planning**:
    *   **Risk-Based Prioritization**: System sorts patients so high-risk mothers are visited first.
    *   **Logic Disclosure**: Shows *WHY* someone is high risk (e.g., Low Hb, High BP).
3.  **Live Field Route Map**:
    *   Visualizes the optimized route for the ASHA worker to save time and reach critical cases faster.
4.  **Mother's AI Companion**:
    *   **Voice Input**: Mothers can speak their symptoms, making it accessible for low-literacy users.
    *   **Report Analyzer**: Extracts metrics (Hb, BP) from reports and explains risk in simple language.

### 🟡 Support Layer (30% Focus)
*   **AI Chatbot**: 24/7 health assistance.
*   **Govt Scheme Checker**: Helps mothers find financial aid.
*   **Hospital Finder**: Locates the nearest emergency facilities.
*   **Medicine Reminder**: Ensures adherence to prescribed vitamins/iron.

---

## 🏗️ Structure Overview
- `/frontend/src/pages/ASHA`: Core ASHA decision tools.
- `/frontend/src/pages/Mother`: Simplified mother-facing tools.
- `/frontend/src/utils`: Decision engines (Risk & Planning).
- `/ai`: Report analysis logic.

## 🎤 Pitch Line
> "MediNest doesn't just store health data; it guides healthcare decisions. We empower ASHA workers with AI that prioritizes their day, ensuring no high-risk mother is left behind."
