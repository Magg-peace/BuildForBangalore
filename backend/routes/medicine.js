import express from 'express';
import axios from 'axios';

const router = express.Router();

// POST check medicine safety
router.post('/check', async (req, res) => {
  try {
    const { medicineName, dosage, trimester = 0, allergies = [] } = req.body;

    if (!medicineName) {
      return res.status(400).json({ error: 'Medicine name required' });
    }

    // Forward to Python AI service
    const response = await axios.post('http://localhost:8000/check-medicine', {
      medicine_name: medicineName,
      dosage: dosage || 'Not specified',
      pregnancy_trimester: trimester,
      allergies: allergies
    });

    res.json({
      success: true,
      safetyCheck: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Medicine check service unavailable'
    });
  }
});

// GET common medicines database
router.get('/database', (req, res) => {
  const medicines = {
    safe: [
      { name: 'Paracetamol', dosage: '500mg', uses: 'Pain, Fever' },
      { name: 'Iron Supplements', dosage: 'As prescribed', uses: 'Anemia prevention' },
      { name: 'Folic Acid', dosage: '400mcg', uses: 'Birth defect prevention' },
      { name: 'Calcium', dosage: '1000-1200mg', uses: 'Bone health' },
      { name: 'Prenatal Vitamins', dosage: '1 per day', uses: 'Nutrition' }
    ],
    caution: [
      { name: 'Aspirin', dosage: '100mg', uses: 'Blood clotting', note: 'Only in certain trimesters' },
      { name: 'Ibuprofen', dosage: '400mg', uses: 'Pain, Fever', note: 'Avoid in 3rd trimester' }
    ]
  };

  res.json({
    success: true,
    medicines: medicines
  });
});

// POST batch check multiple medicines
router.post('/batch-check', async (req, res) => {
  try {
    const { medicines } = req.body;

    if (!Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({ error: 'Medicines array required' });
    }

    const results = await Promise.all(
      medicines.map(med =>
        axios.post('http://localhost:8000/check-medicine', med)
          .then(res => ({ medicine: med.medicine_name, ...res.data }))
          .catch(err => ({ medicine: med.medicine_name, error: err.message }))
      )
    );

    res.json({
      success: true,
      count: results.length,
      results: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Batch check failed'
    });
  }
});

export default router;
