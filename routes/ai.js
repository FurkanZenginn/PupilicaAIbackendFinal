const express = require('express');
const aiController = require('../controllers/aiController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { authLimiter, generalLimiter } = require('../middleware/rateLimiter');
const Joi = require('joi');

const router = express.Router();

// AI-specific validation schemas
const aiValidationSchemas = {
  chatCompletion: Joi.object({
    prompt: Joi.string().min(1).max(8000).required().messages({
      'string.min': 'Prompt cannot be empty',
      'string.max': 'Prompt cannot exceed 8000 characters',
      'any.required': 'Prompt is required'
    }),
    model: Joi.string().valid('gpt-3.5-turbo', 'gpt-4', 'claude-3-sonnet', 'claude-3-haiku', 'gemini-1.5-flash', 'gemini-1.0-pro').optional(),
    temperature: Joi.number().min(0).max(2).optional(),
    maxTokens: Joi.number().min(1).max(4000).optional()
  }),
  
  batchProcess: Joi.object({
    requests: Joi.array().items(
      Joi.object({
        prompt: Joi.string().min(1).max(4000).required(),
        options: Joi.object({
          model: Joi.string().optional(),
          temperature: Joi.number().min(0).max(2).optional(),
          maxTokens: Joi.number().min(1).max(2000).optional()
        }).optional()
      })
    ).min(1).max(10).required().messages({
      'array.min': 'At least one request is required',
      'array.max': 'Maximum 10 requests allowed per batch'
    })
  })
};

// Custom validation middleware for AI endpoints
const validateAI = (schemaName) => {
  return (req, res, next) => {
    const schema = aiValidationSchemas[schemaName];
    if (!schema) {
      return res.status(500).json({
        success: false,
        message: 'Validation schema not found'
      });
    }

    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorMessages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'AI request validation failed',
        errors: errorMessages
      });
    }

    req.body = value;
    next();
  };
};

/**
 * Public AI Routes (with optional authentication for analytics)
 */

// AI service health check
router.get('/health', aiController.healthCheck);

/**
 * Protected AI Routes (Authentication required)
 */

// Main AI chat completion endpoint
router.post('/chat', 
  authLimiter,
  authenticateToken,
  validateAI('chatCompletion'),
  aiController.chatCompletion
);

// Test Gemini integration endpoint
router.post('/test-gemini',
  authLimiter,
  authenticateToken,
  validateAI('chatCompletion'),
  aiController.testGeminiIntegration
);

// Template-based AI processing
router.post('/template/:templateName',
  authLimiter,
  authenticateToken,
  aiController.processTemplate
);

// Batch AI processing
router.post('/batch',
  authLimiter,
  authenticateToken,
  validateAI('batchProcess'),
  aiController.batchProcess
);

// AI analytics endpoint
router.get('/analytics',
  generalLimiter,
  authenticateToken,
  aiController.getAnalytics
);

// Advanced AI features (Competition-grade endpoints)
router.post('/conversation',
  authLimiter,
  authenticateToken,
  aiController.conversationalChat
);

// AI Code Review endpoint
router.post('/code-review',
  authLimiter,
  authenticateToken,
  aiController.codeReview
);

// Document Analysis endpoint
router.post('/analyze-document',
  authLimiter,
  authenticateToken,
  aiController.analyzeDocument
);

// AI Personality Chat
router.post('/personality/:personality',
  authLimiter,
  authenticateToken,
  aiController.personalityChat
);

// Advanced batch processing with real-time progress
router.post('/batch-progress',
  authLimiter,
  authenticateToken,
  aiController.batchProcessWithProgress
);

// Advanced analytics endpoint
router.get('/advanced-analytics',
  generalLimiter,
  authenticateToken,
  aiController.getAdvancedAnalytics
);

// WebSocket status and real-time info
router.get('/websocket-status',
  generalLimiter,
  authenticateToken,
  aiController.getWebSocketStatus
);

// Comprehensive dashboard
router.get('/dashboard',
  generalLimiter,
  authenticateToken,
  aiController.getDashboard
);

/**
 * Demo Routes (Optional auth for public demos)
 */

// Demo chat endpoint with relaxed authentication
router.post('/demo/chat',
  authLimiter,
  optionalAuth,
  validateAI('chatCompletion'),
  aiController.chatCompletion
);

module.exports = router;