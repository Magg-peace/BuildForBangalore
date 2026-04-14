import express from 'express';
import axios from 'axios';

const router = express.Router();

// Call AI service for predictions
router.post('/risk', async (req, res) => {
  try {
    const { age, hemoglobin, blood_pressure_systolic, blood_pressure_diastolic, bmi, trimester, previousConditions } = req.body;

    // Forward to Python AI service
    const aiResponse = await axios.post('http://localhost:8000/predict-risk', {
      age,
      hemoglobin,
      blood_pressure_systolic,
      blood_pressure_diastolic,
      bmi,
      trimester: trimester || 0,
      previous_conditions: previousConditions || []
    });

    res.json({
      success: true,
      prediction: aiResponse.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get prediction from AI service',
      details: error.message
    });
  }
});

// Batch risk predictions for multiple patients
router.post('/batch-risk', async (req, res) => {
  try {
    const { patients } = req.body;

    if (!Array.isArray(patients) || patients.length === 0) {
      return res.status(400).json({ error: 'Patients array required' });
    }

    const predictions = await Promise.all(
      patients.map(patient =>
        axios.post('http://localhost:8000/predict-risk', patient)
          .then(res => ({ patientId: patient.id, ...res.data }))
          .catch(err => ({ patientId: patient.id, error: err.message }))
      )
    );

    res.json({
      success: true,
      count: predictions.length,
      predictions: predictions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Batch prediction failed'
    });
  }
});

export default router;
