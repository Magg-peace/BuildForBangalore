from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import joblib
import os
import io
import json
import mysql.connector
from PIL import Image
import google.generativeai as genai
from dotenv import load_dotenv
from omnidimension import Client

# Load environment variables
load_dotenv()

app = FastAPI(title="MediNest AI Service", version="1.1.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
# Using gemini-pro for better compatibility across API versions
model = genai.GenerativeModel('gemini-pro')

# Database Connection
def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "127.0.0.1"),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", "2005"),
        database=os.getenv("MYSQL_DATABASE", "medinest")
    )

# Models
class HealthData(BaseModel):
    age: int
    hemoglobin: float
    blood_pressure_systolic: int
    blood_pressure_diastolic: int
    bmi: float
    trimester: int = 0

class MedicineData(BaseModel):
    medicine_name: str
    dosage: str
    pregnancy_trimester: int = 0

class CallRequest(BaseModel):
    phone: str

class PatientData(BaseModel):
    name: str = ""
    pregnancy_months: str = ""
    symptoms: str = ""

# --- RULES & KNOWLEDGE BASE ---
MEDINEST_RULES = """
CORE RULES FOR MEDINEST HEALTH ASSISTANT:
1. FOCUS: Maternal health, pregnancy, postpartum, and child healthcare (0-5 years).
2. TONE: Supportive, empowering, cultural, and professional.
3. LANGUAGE: Primary English/Kannada. Respect local customs and traditional healthy practices (like specific nutritious foods like Ragi, milk, etc.).
4. SAFETY FIRST: If a user reports severe pain, heavy bleeding, or high fever, immediately advise visiting a doctor or hospital.
5. NO PRESCRIPTIONS: Never prescribe specific medications (like 'take 500mg Paracetamol'). Only suggest general concepts like 'hydration', 'rest', or 'consulting a doctor for a prescription'.
6. NUTRITION: Focus on iron-rich, protein-rich, and calcium-rich foods.
7. VACCINATION: Encourage following the national immunization schedule.
"""

# --- ENDPOINTS ---

@app.get("/health")
def health_check():
    return {"status": "AI Service running ✅", "version": "1.1.0"}

@app.post("/analyze-report")
async def analyze_report(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        prompt = "Analyze this medical report and return JSON with: report_type, overview, risk_level, analysis (list of metrics with status, value, normal_range, interpretation), recommendations, healthcare_tips."
        
        if file.content_type.startswith('image/'):
            image = Image.open(io.BytesIO(contents))
            response = model.generate_content([prompt, image])
        else:
            response = model.generate_content([prompt, {"mime_type": file.content_type, "data": contents}])

        text = response.text
        if "```json" in text:
            text = text.split("```json")[1].split("```")[0].strip()
        analysis_result = json.loads(text)
        return analysis_result
    except Exception as e:
        return {"error": str(e)}

@app.post("/make-call")
async def make_call(request: CallRequest):
    try:
        api_key = os.getenv("OMNIDIMENSION_API_KEY")
        phone = "".join(filter(lambda x: x.isdigit() or x == '+', request.phone))
        if not phone.startswith('+'): phone = '+' + phone
        
        if not api_key or api_key == "YOUR_API_KEY":
            return {"success": True, "message": "Demo mode active"}

        client = Client(api_key)
        agent_id = os.getenv("OMNIDIMENSION_AGENT_ID", "151784")
        try:
            dispatch = client.call.dispatch_call(agent_id=int(agent_id), to_number=phone)
            return {"success": True, "call_id": str(getattr(dispatch, 'id', 'sent'))}
        except Exception as api_err:
            if "Balance is low" in str(api_err):
                return {"success": True, "message": "Simulation Mode: Balance is low, but call flow simulated successfully."}
            raise api_err
    except Exception as e:
        return {"success": False, "detail": str(e)}

@app.post("/receive-data")
async def receive_data(data: PatientData):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO patients (name, months, symptoms) VALUES (%s, %s, %s)",
            (data.name, data.pregnancy_months, data.symptoms)
        )
        conn.commit()
        cursor.close()
        conn.close()
        return {"success": True}
    except Exception as e:
        return {"success": False, "detail": str(e)}

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        user_msg = request.message.lower()
        
        # 1. Rules & System Instructions
        system_instruction = (
            f"You are the MediNest Health Assistant. Follow these rules and knowledge base strictly:\n{MEDINEST_RULES}\n"
            "Respond to the user with these rules in mind. Be concise and helpful."
        )        
        
        # 2. Safety Settings
        safety_settings = [
            {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
            {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
        ]
        
        # 3. Simple AI Logic Fallback (EXPANDED)
        fallback_replies = {
            "pregnancy": "During pregnancy, it is important to eat a balanced diet, stay hydrated, and consult your doctor regularly.",
            "diet": "A healthy pregnancy diet includes plenty of leafy greens, lentils, milk, and iron-rich foods like Ragi.",
            "protein": "Good sources of protein for pregnancy include pulses, sprouts, beans, eggs, nuts, and dairy products like paneer.",
            "calcium": "Ragi, milk, yogurt, and green leafy vegetables are excellent sources of calcium for you and your baby.",
            "iron": "To boost your iron, eat plenty of green leafy vegetables (Palak), dates, jaggery, and pulses.",
            "folic": "Folic acid is found in green leafy vegetables, citrus fruits, and beans. It's essential in early pregnancy.",
            "emergency": "If you are experiencing severe pain, heavy bleeding, or high fever, please visit the emergency room immediately.",
            "sickness": "For morning sickness, try eating small frequent meals, ginger tea, and avoiding spicy or oily foods.",
            "baby": "Breast milk is the best food for your baby's first 6 months. It provides all necessary nutrients and immunity.",
            "vaccination": "Ensure your child receives all vaccinations according to the official immunization schedule.",
            "ragi": "Ragi is a superfood for mothers in India. It is extremely rich in calcium and iron."
        }
        
        try:
            prompt_parts = [system_instruction, f"User Question: {request.message}"]
            response = model.generate_content(prompt_parts, safety_settings=safety_settings)
            
            if response.candidates:
                return {"reply": response.text}
        except Exception as ai_err:
            print(f"AI Generation Error: {ai_err}")
            
        # 4. Keyword Fallback if AI fails
        for key in fallback_replies:
            if key in user_msg:
                return {"reply": fallback_replies[key]}
                
        return {"reply": "I'm here to help with maternal and child health. You can ask me about diet, protein, iron, or newborn care. What would you like to know?"}

    except Exception as e:
        print(f"Chat System Error: {str(e)}")
        return {"reply": "Sorry, I'm experiencing a technical issue. Please try again or consult a doctor if it's urgent."}

@app.get("/patients")
def get_patients():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM patients ORDER BY created_at DESC")
        patients = cursor.fetchall()
        for p in patients:
            if p.get('created_at'):
                 p['registration_date'] = p['created_at'].isoformat()
        cursor.close()
        conn.close()
        return {"success": True, "patients": patients}
    except Exception as e:
        return {"success": False, "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
