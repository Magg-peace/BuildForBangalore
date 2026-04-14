import express from 'express';
import axios from 'axios';

const router = express.Router();

// POST send chat message
router.post('/message', async (req, res) => {
  try {
    const { query, language = 'english' } = req.body;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({ error: 'Query required' });
    }

    // Forward to Python chatbot service
    const response = await axios.post('http://localhost:8000/chatbot', {
      query: query,
      language: language
    });

    res.json({
      success: true,
      response: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Chatbot service unavailable',
      defaultResponse: 'Please consult with a healthcare provider for medical advice.'
    });
  }
});

// GET suggested questions
router.get('/suggestions', (req, res) => {
  const suggestions = [
    'What should I eat during pregnancy?',
    'How can I prevent anemia?',
    'Is exercise safe during pregnancy?',
    'What vaccinations do I need?',
    'What are signs of labor?',
    'How to handle morning sickness?',
    'Is iron supplementation necessary?',
    'What foods are high in calcium?'
  ];

  res.json({
    success: true,
    suggestions: suggestions
  });
});

// POST rate response (for improving AI)
router.post('/rate', (req, res) => {
  const { messageId, rating, feedback } = req.body;

  res.json({
    success: true,
    message: 'Feedback recorded',
    id: messageId,
    rating: rating,
    timestamp: new Date().toISOString()
  });
});

export default router;
