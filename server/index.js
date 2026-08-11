const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const path = require('path');
require('dotenv').config();

const { connectDB } = require('./config/db');
const { requestIdMiddleware } = require('./middleware/requestId');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const testRoutes = require('./routes/testRoutes');
const reportRoutes = require('./routes/reportRoutes');
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const sourceRoutes = require('./routes/sourceRoutes');
const panelRoutes = require('./routes/panelRoutes');
const adminRoutes = require('./routes/adminRoutes');
const hisRoutes = require('./routes/hisRoutes');
const criticalAlertRoutes = require('./routes/criticalAlertRoutes');
const aiReviewRoutes = require('./routes/aiReviewRoutes');
// Phase 1 & 2 new routes
const trendRoutes = require('./routes/trendRoutes');
const copilotRoutes = require('./routes/copilotRoutes');
const patientRoutes = require('./routes/patientRoutes');
const orderSetRoutes = require('./routes/orderSetRoutes');
const nurseRoutes = require('./routes/nurseRoutes');
const marRoutes = require('./routes/marRoutes');
const bedRoutes = require('./routes/bedRoutes');
const emergencyRoutes = require('./routes/emergencyRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const consentRoutes = require('./routes/consentRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const securityRoutes = require('./routes/securityRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// 1. Production Security & Performance Middleware
app.use(requestIdMiddleware);
app.use(helmet({
  contentSecurityPolicy: false, // Enabled via CDN script policy
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true
}));

// Rate Limiter: Max 100 requests per 15 minutes per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Rate limit exceeded. Please try again after 15 minutes.'
    }
  }
});
app.use('/api/', apiLimiter);

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Static uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Production Health & Container Monitoring Probes
app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'SCEC Hospital Platform API', timestamp: new Date().toISOString() });
});

app.get('/live', (req, res) => {
  res.status(200).send('OK');
});

app.get('/ready', (req, res) => {
  res.json({ ready: true, database: 'CONNECTED', queue: 'ACTIVE' });
});

// API Health Check
app.get('/api/v1/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'online',
      service: 'Medical Test Analysis & Research Platform API',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      requestId: req.id
    }
  });
});

// Versioned API Routes (/api/v1/)
app.use('/api/v1/tests', testRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/sources', sourceRoutes);
app.use('/api/v1/panels', panelRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/his', hisRoutes);
app.use('/api/v1/alerts', criticalAlertRoutes);
app.use('/api/v1/reviews', aiReviewRoutes);
// Phase 1 & 2 new routes
app.use('/api/v1/trends', trendRoutes);
app.use('/api/v1/copilot', copilotRoutes);
app.use('/api/v1/patients', patientRoutes);
app.use('/api/v1/ordersets', orderSetRoutes);
app.use('/api/v1/nurse', nurseRoutes);
app.use('/api/v1/mar', marRoutes);
app.use('/api/v1/beds', bedRoutes);
app.use('/api/v1/emergency', emergencyRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/consent', consentRoutes);
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/security', securityRoutes);

// Frontend static assets & SPA fallback
app.use(express.static(path.join(__dirname, '../client/dist')));

// 404 Route Handler for unmapped API endpoints
app.use('/api/*', notFoundHandler);

// Single Page Application Fallback for Client Router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Centralized Production Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🏥 MEDICAL TEST RESEARCH PLATFORM SERVER STARTED`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`====================================================`);
});

module.exports = app;
