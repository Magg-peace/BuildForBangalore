import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import routes
import hospitalsRoutes from './routes/hospitals-real.js';
import schemesRoutes from './routes/schemes.js';
import predictionRoutes from './routes/prediction.js';
import reportsRoutes from './routes/reports.js';
import chatbotRoutes from './routes/chatbot.js';
import medicineRoutes from './routes/medicine.js';
import authRoutes from './routes/auth.js';

// Import database
import { testConnection, initializeTables } from './config/database.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
// Configure CORS for development and production
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5000',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:5000',
      process.env.FRONTEND_URL || 'http://localhost:3000'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins for dev
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Add security headers for Cross-Origin requests
app.use((req, res, next) => {
  // Allow window.closed calls from popup windows
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  // res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp'); // Removing COEP to avoid Google OAuth cross-origin blocking
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'Server is running ✅', 
    timestamp: new Date(),
    version: '1.0.0',
    services: [
      'Hospitals API',
      'Government Schemes',
      'AI Predictions',
      'Report Analysis',
      'Chatbot',
      'Medicine Safety Checker',
      'Authentication'
    ]
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/hospitals', hospitalsRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/predict', predictionRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/medicine', medicineRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'MediNest AI Backend API',
    version: '1.0.0',
    health: '/health',
    endpoints: {
      hospitals: '/api/hospitals',
      schemes: '/api/schemes',
      predict: '/api/predict',
      reports: '/api/reports',
      chatbot: '/api/chatbot',
      medicine: '/api/medicine'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({ 
    error: err.message || 'Internal server error',
    code: err.code
  });
});

// Start server
app.listen(PORT, async () => {
  console.log(`\n🚀 MediNest AI Backend Server`);
  console.log(`📍 Running on http://localhost:${PORT}`);
  console.log(`🏥 API Documentation: http://localhost:${PORT}/health`);
  console.log(`\n⏳ Initializing MySQL Database...`);
  
  // Test database connection
  const connected = await testConnection();
  if (connected) {
    // Initialize tables
    await initializeTables();
  }
  
  console.log(`\n✅ Services ready:`);
  console.log(`   • AI Risk Predictions`);
  console.log(`   • Report Analysis`);
  console.log(`   • Hospital Finder`);
  console.log(`   • Government Schemes`);
  console.log(`   • Chatbot`);
  console.log(`   • Medicine Safety Checker\n`);
});

export default app;
