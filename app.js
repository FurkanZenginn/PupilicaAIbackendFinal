const createError = require('http-errors');
const express = require('express');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const helmet = require('helmet');

// Import configuration and database
const config = require('./config');
const database = require('./config/database');
const { swaggerUi, specs } = require('./config/swagger');

// Import routes
const apiRoutes = require('./routes/api');

// Import middleware
const { 
  globalErrorHandler, 
  notFoundHandler, 
  logError,
  handleUncaughtException 
} = require('./middleware/errorHandler');
const { generalLimiter } = require('./middleware/rateLimiter');

// Handle uncaught exceptions
handleUncaughtException();

// Connect to database
database.connect().catch(err => {
  console.error('Failed to connect to database:', err.message);
  process.exit(1);
});

var app = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.ALLOWED_ORIGINS?.split(',') || []
    : ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Rate limiting
app.use(generalLimiter);

// Body parsing middleware
app.use(logger('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));
app.use(cookieParser());

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }'
}));

// API routes
app.use('/', apiRoutes);

// Error handling middleware
app.use(logError);
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;
