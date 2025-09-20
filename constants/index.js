/**
 * Application Constants
 * Eliminates magic numbers and string literals throughout the application
 * Improves maintainability and reduces errors
 */

// Rate Limiting Constants
const RATE_LIMITS = {
  GENERAL: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100
  },
  AUTH: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 10
  },
  PASSWORD: {
    WINDOW_MS: 60 * 60 * 1000, // 1 hour
    MAX_REQUESTS: 3
  }
};

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500
};

// Error Codes
const ERROR_CODES = {
  // Authentication Errors
  MISSING_TOKEN: 'MISSING_TOKEN',
  INVALID_TOKEN_FORMAT: 'INVALID_TOKEN_FORMAT',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  TOKEN_VERIFICATION_FAILED: 'TOKEN_VERIFICATION_FAILED',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  INVALID_TOKEN: 'INVALID_TOKEN',
  AUTHENTICATION_REQUIRED: 'AUTHENTICATION_REQUIRED',
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',
  
  // Validation Errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  MISSING_USER_ID_PARAM: 'MISSING_USER_ID_PARAM',
  
  // Rate Limiting
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  AUTH_RATE_LIMIT_EXCEEDED: 'AUTH_RATE_LIMIT_EXCEEDED',
  PASSWORD_RATE_LIMIT_EXCEEDED: 'PASSWORD_RATE_LIMIT_EXCEEDED',
  
  // Business Logic Errors
  USER_ALREADY_EXISTS: 'USER_ALREADY_EXISTS',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  PROFILE_INCOMPLETE: 'PROFILE_INCOMPLETE',
  
  // System Errors
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  DATABASE_CONNECTION_ERROR: 'DATABASE_CONNECTION_ERROR'
};

// Success Messages
const SUCCESS_MESSAGES = {
  USER_REGISTERED: 'User registered successfully',
  USER_LOGGED_IN: 'Login successful',
  TOKEN_REFRESHED: 'Token refreshed successfully',
  USER_LOGGED_OUT: 'Logout successful',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  PROFILE_COMPLETED: 'Profile completed successfully',
  ACCOUNT_DEACTIVATED: 'Account deactivated successfully'
};

// Validation Constants
const VALIDATION_RULES = {
  PASSWORD: {
    MIN_LENGTH: 6,
    MAX_LENGTH: 128
    // Removed PATTERN - only minimum length required
  },
  NAME: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 50
  },
  SCHOOL_NAME: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 100
  },
  EMAIL: {
    MIN_DOMAIN_SEGMENTS: 2
  }
};

// User Departments
const DEPARTMENTS = {
  EMPTY: '',
  PHARMACY: 'Eczacılık',
  MEDICINE: 'Tıp Fakültesi'
};

// JWT Constants
const JWT_CONFIG = {
  DEFAULT_EXPIRES_IN: '24h',
  DEFAULT_REFRESH_EXPIRES_IN: '7d',
  ISSUER: 'aihackathon-auth',
  AUDIENCE: 'aihackathon-client'
};

// AI Service Constants
const AI_CONFIG = {
  MODELS: {
    GPT_4: 'gpt-4',
    GPT_3_5_TURBO: 'gpt-3.5-turbo',
    CLAUDE_3_SONNET: 'claude-3-sonnet',
    CLAUDE_3_HAIKU: 'claude-3-haiku',
    GEMINI_2_5_FLASH: 'gemini-2.5-flash',
    GEMINI_1_5_PRO: 'gemini-1.5-pro',
    GEMINI_1_5_FLASH: 'gemini-1.5-flash'
  },
  PROVIDERS: {
    OPENAI: 'openai',
    ANTHROPIC: 'anthropic',
    GEMINI: 'gemini',
    MOCK: 'mock'
  },
  DEFAULT_TEMPERATURE: 0.7,
  DEFAULT_MAX_TOKENS: 1000,
  CACHE_TTL: 3600000, // 1 hour in milliseconds
  MAX_BATCH_SIZE: 20,
  MAX_DOCUMENT_SIZE: 10000,
  GEMINI_CONFIG: {
    BASE_URL: 'https://generativelanguage.googleapis.com/v1beta',
    DEFAULT_MODEL: 'gemini-2.5-flash',
    MAX_TOKENS: 8192,
    SAFETY_SETTINGS: {
      HATE_SPEECH: 'BLOCK_MEDIUM_AND_ABOVE',
      DANGEROUS_CONTENT: 'BLOCK_MEDIUM_AND_ABOVE',
      HARASSMENT: 'BLOCK_MEDIUM_AND_ABOVE',
      SEXUALLY_EXPLICIT: 'BLOCK_MEDIUM_AND_ABOVE'
    }
  }
};

// Database Constants
const DB_CONFIG = {
  CONNECTION_STATES: {
    DISCONNECTED: 0,
    CONNECTED: 1,
    CONNECTING: 2,
    DISCONNECTING: 3
  },
  CONNECTION_STATE_NAMES: [
    'disconnected',
    'connected', 
    'connecting',
    'disconnecting'
  ]
};

// Environment Constants
const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test'
};

// Security Constants
const SECURITY = {
  DEFAULT_BCRYPT_ROUNDS: 12,
  TOKEN_REFRESH_BUFFER_MINUTES: 15
};

module.exports = {
  RATE_LIMITS,
  HTTP_STATUS,
  ERROR_CODES,
  SUCCESS_MESSAGES,
  VALIDATION_RULES,
  DEPARTMENTS,
  JWT_CONFIG,
  AI_CONFIG,
  DB_CONFIG,
  ENVIRONMENTS,
  SECURITY
};