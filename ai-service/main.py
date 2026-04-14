from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import joblib
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="MediNest AI Service", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class HealthData(BaseModel):
    age: int
    hemoglobin: float
    blood_pressure_systolic: int
    blood_pressure_diastolic: int
    bmi: float
    trimester: int = 0  # 0 for child health, 1-3 for pregnancy
    previous_conditions: list = []

class MedicineData(BaseModel):
    medicine_name: str
    dosage: str
    pregnancy_trimester: int = 0
    allergies: list = []

class ReportData(BaseModel):
    extracted_metrics: dict
    pregnancy_status: int = 0

# Health Check
@app.get("/health")
def health_check():
    return {"status": "AI Service running ✅", "version": "1.0.0"}

# 🧠 AI Risk Prediction
@app.post("/predict-risk")
def predict_risk(data: HealthData):
    """
    AI risk prediction for pregnancy & child health
    Returns risk level: LOW, MODERATE, HIGH
    """
    try:
        # Simple risk scoring logic (can be replaced with ML model)
        risk_score = 0
        alerts = []
        
        # Hemoglobin check
        if data.hemoglobin < 11.0:
            risk_score += 30
            alerts.append("⚠️ Low hemoglobin - Risk of anemia detected")
        
        # BP check
        if data.blood_pressure_systolic > 140 or data.blood_pressure_diastolic > 90:
            risk_score += 25
            alerts.append("⚠️ High blood pressure detected")
        
        # BMI check
        if data.bmi > 30:
            risk_score += 20
            alerts.append("⚠️ High BMI - Monitor weight carefully")
        
        # Pregnancy-specific checks
        if data.trimester > 0:
            if data.age > 35:
                risk_score += 15
                alerts.append("⚠️ Advanced maternal age - More frequent monitoring needed")
        
        # Determine risk level
        if risk_score >= 60:
            risk_level = "CRITICAL"
            action = "🚨 Immediate medical checkup required"
        elif risk_score >= 40:
            risk_level = "HIGH"
            action = "⚠️ Schedule doctor appointment within 3-5 days"
        elif risk_score >= 20:
            risk_level = "MODERATE"
            action = "ℹ️ Monitor health, schedule routine checkup"
        else:
            risk_level = "LOW"
            action = "✅ Continue with routine care"
        
        return {
            "risk_level": risk_level,
            "risk_score": min(risk_score, 100),
            "alerts": alerts,
            "recommended_action": action,
            "follow_up_date": "7 days"
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# 📄 Report Analysis (OCR + Data Extraction)
@app.post("/analyze-report")
async def analyze_report(file: UploadFile = File(...)):
    """
    Upload medical report (PDF/image) → Extract health metrics
    """
    try:
        # In production: Use Tesseract OCR or Google Vision API
        # For now: Return mock data
        
        return {
            "extracted_metrics": {
                "hemoglobin": 12.5,
                "blood_pressure": "120/80",
                "blood_sugar": 95,
                "platelets": 150000,
                "test_date": "2024-04-13"
            },
            "report_type": "Blood Test",
            "analysis": "All values within normal range ✅",
            "recommendations": ["Continue prenatal vitamins", "Regular exercise", "Balanced diet"]
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# 💊 Medicine Safety Checker
@app.post("/check-medicine")
def check_medicine(data: MedicineData):
    """
    Check if medicine is safe during pregnancy
    """
    try:
        # Safe medicines database (simplified)
        safe_medicines = {
            "prenatal vitamins": "SAFE",
            "iron supplements": "SAFE",
            "calcium": "SAFE",
            "folic acid": "SAFE",
            "paracetamol": "SAFE",
            "aspirin": "CAUTION",
            "ibuprofen": "CAUTION",
            "amoxicillin": "SAFE",
            "metformin": "SAFE"
        }
        
        medicine_lower = data.medicine_name.lower()
        
        # Check safety
        if medicine_lower in safe_medicines:
            safety_status = safe_medicines[medicine_lower]
        else:
            safety_status = "CONSULT_DOCTOR"
        
        # Generate response
        if safety_status == "SAFE":
            message = f"✅ {data.medicine_name} is generally safe during pregnancy"
            action = "Can be taken as prescribed"
        elif safety_status == "CAUTION":
            message = f"⚠️ {data.medicine_name} requires caution during pregnancy"
            action = "Consult doctor before taking"
        else:
            message = f"❓ {data.medicine_name} - Please consult doctor"
            action = "Do not take without medical consultation"
        
        return {
            "medicine_name": data.medicine_name,
            "safety_status": safety_status,
            "message": message,
            "action": action,
            "trimester": data.trimester or "Not pregnant",
            "category": "Pregnancy Safety Information"
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# 🤖 Chatbot Intent Detection
@app.post("/chatbot")
def chatbot(data: dict):
    """
    Health-related chatbot responses
    """
    try:
        query = data.get("query", "").lower()
        
        # Simple intent matching
        responses = {
            "anemia": "Anemia in pregnancy can be managed with iron supplements, folic acid, and a balanced diet rich in iron-containing foods. Consult your doctor for dosage.",
            "pregnancy": "Regular prenatal checkups, healthy diet, exercise, and prenatal vitamins are essential during pregnancy.",
            "labor": "Labor typically lasts 6-12 hours for first pregnancy. Contact hospital if contractions are 5 minutes apart.",
            "vaccination": "Vaccinations like Td (tetanus) are safe during pregnancy. Consult your doctor about which vaccines are recommended.",
            "exercise": "Moderate exercise like walking, swimming, and yoga is safe during pregnancy. Avoid high-impact activities.",
            "diet": "Ensure adequate protein, calcium, iron, and folic acid. Eat fruits, vegetables, whole grains, and dairy products.",
        }
        
        # Find matching response
        response = "I don't have specific information about that. Please consult a healthcare provider."
        for key, value in responses.items():
            if key in query:
                response = value
                break
        
        return {
            "query": query,
            "response": response,
            "language": "english",
            "category": "Health Information"
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
