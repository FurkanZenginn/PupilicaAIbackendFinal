const express = require('express');
const authRoutes = require('./auth');
const caseRoutes = require('./cases');
const cloudinaryRoutes = require('./cloudinary');
// const aiRoutes = require('./ai'); // Temporarily disabled

const router = express.Router();

// API version prefix
const API_VERSION = '/api/v1';

// Health check for the entire API
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    data: {
      service: 'aihackathon-backend',
      version: '1.0.0',
      status: 'operational',
      timestamp: new Date().toISOString()
    }
  });
});

// API documentation endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'AI Backend API',
    data: {
      version: '1.0.0',
      documentation: {
        interactive: `${req.protocol}://${req.get('host')}/api-docs`,
        health: `${req.protocol}://${req.get('host')}/health`
      },
      endpoints: {
        authentication: [
          'POST /auth/register - Register new user',
          'POST /auth/login - Login user',
          'POST /auth/refresh-token - Refresh access token',
          'GET /auth/profile - Get user profile',
          'PUT /auth/profile - Update user profile',
          'POST /auth/complete-profile - Complete user profile',
          'GET /auth/profile-status - Get profile completion status',
          'GET /auth/departments - Get available departments',
          'PUT /auth/change-password - Change password',
          'POST /auth/logout - Logout user',
          'POST /auth/logout-all - Logout from all devices',
          'DELETE /auth/account - Deactivate account',
          'GET /auth/me - Get current user info',
          'GET /auth/health - Auth service health check'
        ],
        cases: [
          'GET /cases - Get all cases with filtering and pagination',
          'GET /cases/statistics - Get case statistics',
          'GET /cases/department/:deptId - Get cases by department',
          'GET /cases/:id - Get single case by ID',
          'POST /cases - Create new case (Auth required)',
          'PUT /cases/:id - Update case (Auth required)',
          'DELETE /cases/:id - Delete case (Auth required)',
          'POST /cases/:id/diagnosis - Submit diagnosis (Auth required)',
          'POST /cases/:id/ai-hint - Get AI hint (Auth required)',
          'POST /cases/bulk-import - Bulk import cases (Auth required)',
          'GET /cases/search/advanced - Advanced case search',
          'POST /cases/departments/filter - Filter cases by multiple departments'
        ],
        ai: [
          'POST /ai/chat - AI chat completion with Gemini',
          'POST /ai/conversation - Conversational AI with memory',
          'POST /ai/code-review - AI code review and analysis',
          'POST /ai/analyze-document - Smart document analysis',
          'POST /ai/personality/:name - AI personality chat',
          'POST /ai/template/:name - Template-based AI processing',
          'POST /ai/batch - Batch AI processing',
          'POST /ai/batch-progress - Batch processing with real-time progress',
          'GET /ai/analytics - AI performance analytics',
          'GET /ai/advanced-analytics - Comprehensive AI analytics',
          'GET /ai/dashboard - Comprehensive dashboard',
          'GET /ai/websocket-status - Real-time connection status',
          'GET /ai/health - AI service health check'
        ],
        realtime: [
          'WebSocket /socket.io - Real-time communication',
          'Event: connected - Connection established',
          'Event: aiThinking - AI processing notification',
          'Event: aiResponse - AI response broadcast',
          'Event: realtimeMetrics - Live dashboard metrics',
          'Event: batchProgress - Batch processing updates',
          'Event: systemHealthUpdate - System health monitoring'
        ],
        cloudinary: [
          'POST /cloudinary/upload - Upload file to Cloudinary',
          'DELETE /cloudinary/:publicId - Delete file from Cloudinary',
          'GET /cloudinary/:publicId - Get file details from Cloudinary',
          'POST /cloudinary/generate-url - Generate transformed media URL'
        ]
      }
    }
  });
});

// Mount routes
router.use(`${API_VERSION}/auth`, authRoutes);
router.use(`${API_VERSION}/cases`, caseRoutes);
router.use(`${API_VERSION}/cloudinary`, cloudinaryRoutes);
// router.use(`${API_VERSION}/ai`, aiRoutes); // Temporarily disabled

module.exports = router;