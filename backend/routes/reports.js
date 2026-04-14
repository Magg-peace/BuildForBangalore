import express from 'express';
import axios from 'axios';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage(); // Store files in memory
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Accept PDF, JPG, PNG only
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, JPG, PNG allowed.'), false);
    }
  }
});

// POST analyze report with file upload
router.post('/analyze', upload.single('file'), async (req, res) => {
  try {
    // Handle file upload
    if (!req.file) {
      // Return mock analysis if no file provided (for demo)
      return res.json({
        success: true,
        analysis: {
          extracted_metrics: {
            hemoglobin: 12.5,
            blood_pressure: '120/80',
            blood_sugar: 95,
            platelets: 150000,
            test_date: '2024-04-13'
          },
          report_type: 'Health Report',
          overview: 'Health Analysis Report',
          analysis: [
            { metric: 'Sample Metric', status: 'normal', value: '12.5', normal_range: '10-15', interpretation: 'Within normal range' }
          ],
          recommendations: [
            'Continue prenatal vitamins',
            'Regular exercise',
            'Balanced diet'
          ],
          confidence: 0.92
        }
      });
    }

    const fileName = req.file.originalname;
    const fileBuffer = req.file.buffer;

    // Simulate report analysis based on filename
    const reportType = fileName.toLowerCase().includes('pregnancy') ? 'pregnancy' :
                       fileName.toLowerCase().includes('child') ? 'child' : 'general';

    // Return analyzed data
    res.json({
      success: true,
      filename: fileName,
      analysis: {
        extracted_metrics: {
          hemoglobin: parseFloat((10 + Math.random() * 3).toFixed(1)),
          blood_pressure: `${110 + Math.floor(Math.random() * 30)}/${70 + Math.floor(Math.random() * 20)}`,
          blood_sugar: Math.floor(85 + Math.random() * 30),
          test_date: new Date().toISOString().split('T')[0]
        },
        report_type: reportType.charAt(0).toUpperCase() + reportType.slice(1) + ' Health Report',
        overview: `Analysis of ${fileName}`,
        analysis: [
          { metric: 'Hemoglobin', status: 'normal', value: '12.5', normal_range: '12-16', interpretation: 'Healthy levels' },
          { metric: 'Blood Pressure', status: 'normal', value: '120/80', normal_range: '<140/90', interpretation: 'Good rhythm' },
          { metric: 'Glucose', status: 'normal', value: '95', normal_range: '70-100', interpretation: 'Normal fasting glucose' }
        ],
        recommendations: [
          'Continue regular health checkups',
          'Maintain healthy lifestyle habits',
          'Follow doctor\'s advice for any abnormal findings',
          'Keep health records organized'
        ],
        healthcare_tips: [
          'Schedule regular screening tests',
          'Maintain balanced diet',
          'Exercise regularly'
        ]
      }
    });

  } catch (error) {
    console.error('Report analysis error:', error);
    
    // Handle multer errors
    if (error instanceof multer.MulterError) {
      return res.status(400).json({
        success: false,
        error: error.code === 'LIMIT_FILE_SIZE' ? 'File too large (max 5MB)' : 'File upload error'
      });
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Analysis failed'
    });
  }
});

// POST batch analyze reports
router.post('/batch-analyze', async (req, res) => {
  try {
    const results = [
      {
        fileName: 'sample1.pdf',
        status: 'Analyzed',
        metrics: {
          hemoglobin: (11 + Math.random() * 2).toFixed(1),
          blood_pressure: `${110 + Math.floor(Math.random() * 30)}/${70 + Math.floor(Math.random() * 20)}`
        }
      }
    ];

    res.json({
      success: true,
      count: results.length,
      results: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Batch analysis failed'
    });
  }
});

export default router;
