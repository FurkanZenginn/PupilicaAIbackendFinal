/**
 * Error Types and Constants
 * Eliminates string literals and improves type safety
 * Provides centralized error management
 */

/**
 * HTTP Status Codes Enum
 */
const HttpStatus = Object.freeze({
  // Success
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  
  // Client Errors
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  
  // Server Errors
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504
});

/**
 * Error Types Enum
 */
const ErrorType = Object.freeze({
  // Validation Errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_INPUT: 'INVALID_INPUT',
  MISSING_REQUIRED_FIELD: 'MISSING_REQUIRED_FIELD',
  INVALID_FORMAT: 'INVALID_FORMAT',
  
  // Authentication Errors
  AUTHENTICATION_FAILED: 'AUTHENTICATION_FAILED',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  TOKEN_INVALID: 'TOKEN_INVALID',
  TOKEN_MISSING: 'TOKEN_MISSING',
  TOKEN_MALFORMED: 'TOKEN_MALFORMED',
  REFRESH_TOKEN_EXPIRED: 'REFRESH_TOKEN_EXPIRED',
  REFRESH_TOKEN_INVALID: 'REFRESH_TOKEN_INVALID',
  
  // Authorization Errors
  ACCESS_DENIED: 'ACCESS_DENIED',
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',
  RESOURCE_FORBIDDEN: 'RESOURCE_FORBIDDEN',
  
  // Resource Errors
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  RESOURCE_ALREADY_EXISTS: 'RESOURCE_ALREADY_EXISTS',
  USER_ALREADY_EXISTS: 'USER_ALREADY_EXISTS',
  
  // Business Logic Errors
  BUSINESS_RULE_VIOLATION: 'BUSINESS_RULE_VIOLATION',
  PROFILE_INCOMPLETE: 'PROFILE_INCOMPLETE',
  ACCOUNT_DEACTIVATED: 'ACCOUNT_DEACTIVATED',
  OPERATION_NOT_PERMITTED: 'OPERATION_NOT_PERMITTED',
  
  // Rate Limiting Errors
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  QUOTA_EXCEEDED: 'QUOTA_EXCEEDED',
  
  // System Errors
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  DATABASE_ERROR: 'DATABASE_ERROR',
  CONNECTION_ERROR: 'CONNECTION_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  EXTERNAL_SERVICE_ERROR: 'EXTERNAL_SERVICE_ERROR',
  
  // AI Service Errors
  AI_SERVICE_ERROR: 'AI_SERVICE_ERROR',
  AI_PROVIDER_ERROR: 'AI_PROVIDER_ERROR',
  AI_QUOTA_EXCEEDED: 'AI_QUOTA_EXCEEDED',
  AI_TIMEOUT: 'AI_TIMEOUT',
  
  // File/Upload Errors
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
  UPLOAD_FAILED: 'UPLOAD_FAILED',
  
  // Network Errors
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  CONNECTION_REFUSED: 'CONNECTION_REFUSED'
});

/**
 * Error Categories
 */
const ErrorCategory = Object.freeze({
  CLIENT_ERROR: 'CLIENT_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  BUSINESS_ERROR: 'BUSINESS_ERROR',
  SYSTEM_ERROR: 'SYSTEM_ERROR',
  EXTERNAL_ERROR: 'EXTERNAL_ERROR'
});

/**
 * Error Severity Levels
 */
const ErrorSeverity = Object.freeze({
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL'
});

/**
 * Error Messages
 */
const ErrorMessage = Object.freeze({
  // Generic messages
  INTERNAL_ERROR: 'An internal error occurred',
  VALIDATION_FAILED: 'Validation failed',
  UNAUTHORIZED_ACCESS: 'Unauthorized access',
  FORBIDDEN_RESOURCE: 'Access to this resource is forbidden',
  RESOURCE_NOT_FOUND: 'The requested resource was not found',
  
  // Authentication messages
  INVALID_CREDENTIALS: 'Invalid email or password',
  TOKEN_EXPIRED: 'Your session has expired. Please login again',
  TOKEN_INVALID: 'Invalid authentication token',
  AUTHENTICATION_REQUIRED: 'Authentication is required to access this resource',
  
  // User messages
  USER_NOT_FOUND: 'User not found',
  USER_ALREADY_EXISTS: 'A user with this email already exists',
  PROFILE_INCOMPLETE: 'Please complete your profile to continue',
  ACCOUNT_DEACTIVATED: 'Your account has been deactivated',
  
  // Validation messages
  REQUIRED_FIELD_MISSING: 'Required field is missing',
  INVALID_EMAIL_FORMAT: 'Please provide a valid email address',
  PASSWORD_TOO_WEAK: 'Password does not meet security requirements',
  INVALID_PASSWORD_LENGTH: 'Password must be between 6 and 128 characters',
  
  // Rate limiting messages
  RATE_LIMIT_EXCEEDED: 'Too many requests. Please try again later',
  TOO_MANY_LOGIN_ATTEMPTS: 'Too many login attempts. Please try again later',
  
  // AI Service messages
  AI_SERVICE_UNAVAILABLE: 'AI service is temporarily unavailable',
  AI_QUOTA_EXCEEDED: 'AI service quota exceeded',
  AI_PROCESSING_FAILED: 'AI processing failed'
});

/**
 * Success Messages
 */
const SuccessMessage = Object.freeze({
  USER_REGISTERED: 'User registered successfully',
  USER_LOGGED_IN: 'Login successful',
  USER_LOGGED_OUT: 'Logout successful',
  TOKEN_REFRESHED: 'Token refreshed successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PROFILE_COMPLETED: 'Profile completed successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  ACCOUNT_DEACTIVATED: 'Account deactivated successfully',
  DATA_RETRIEVED: 'Data retrieved successfully',
  OPERATION_SUCCESSFUL: 'Operation completed successfully'
});

/**
 * Error-to-HttpStatus mapping
 */
const ErrorStatusMap = Object.freeze({
  [ErrorType.VALIDATION_ERROR]: HttpStatus.BAD_REQUEST,
  [ErrorType.INVALID_INPUT]: HttpStatus.BAD_REQUEST,
  [ErrorType.MISSING_REQUIRED_FIELD]: HttpStatus.BAD_REQUEST,
  [ErrorType.INVALID_FORMAT]: HttpStatus.BAD_REQUEST,
  
  [ErrorType.AUTHENTICATION_FAILED]: HttpStatus.UNAUTHORIZED,
  [ErrorType.INVALID_CREDENTIALS]: HttpStatus.UNAUTHORIZED,
  [ErrorType.TOKEN_EXPIRED]: HttpStatus.UNAUTHORIZED,
  [ErrorType.TOKEN_INVALID]: HttpStatus.UNAUTHORIZED,
  [ErrorType.TOKEN_MISSING]: HttpStatus.UNAUTHORIZED,
  
  [ErrorType.ACCESS_DENIED]: HttpStatus.FORBIDDEN,
  [ErrorType.INSUFFICIENT_PERMISSIONS]: HttpStatus.FORBIDDEN,
  [ErrorType.RESOURCE_FORBIDDEN]: HttpStatus.FORBIDDEN,
  
  [ErrorType.RESOURCE_NOT_FOUND]: HttpStatus.NOT_FOUND,
  [ErrorType.USER_NOT_FOUND]: HttpStatus.NOT_FOUND,
  
  [ErrorType.RESOURCE_ALREADY_EXISTS]: HttpStatus.CONFLICT,
  [ErrorType.USER_ALREADY_EXISTS]: HttpStatus.CONFLICT,
  
  [ErrorType.RATE_LIMIT_EXCEEDED]: HttpStatus.TOO_MANY_REQUESTS,
  [ErrorType.TOO_MANY_REQUESTS]: HttpStatus.TOO_MANY_REQUESTS,
  
  [ErrorType.INTERNAL_ERROR]: HttpStatus.INTERNAL_SERVER_ERROR,
  [ErrorType.DATABASE_ERROR]: HttpStatus.INTERNAL_SERVER_ERROR,
  [ErrorType.SERVICE_UNAVAILABLE]: HttpStatus.SERVICE_UNAVAILABLE
});

/**
 * Error-to-Category mapping
 */
const ErrorCategoryMap = Object.freeze({
  [ErrorType.VALIDATION_ERROR]: ErrorCategory.VALIDATION_ERROR,
  [ErrorType.INVALID_INPUT]: ErrorCategory.VALIDATION_ERROR,
  [ErrorType.MISSING_REQUIRED_FIELD]: ErrorCategory.VALIDATION_ERROR,
  
  [ErrorType.AUTHENTICATION_FAILED]: ErrorCategory.AUTHENTICATION_ERROR,
  [ErrorType.INVALID_CREDENTIALS]: ErrorCategory.AUTHENTICATION_ERROR,
  [ErrorType.TOKEN_EXPIRED]: ErrorCategory.AUTHENTICATION_ERROR,
  
  [ErrorType.ACCESS_DENIED]: ErrorCategory.AUTHORIZATION_ERROR,
  [ErrorType.INSUFFICIENT_PERMISSIONS]: ErrorCategory.AUTHORIZATION_ERROR,
  
  [ErrorType.BUSINESS_RULE_VIOLATION]: ErrorCategory.BUSINESS_ERROR,
  [ErrorType.PROFILE_INCOMPLETE]: ErrorCategory.BUSINESS_ERROR,
  
  [ErrorType.INTERNAL_ERROR]: ErrorCategory.SYSTEM_ERROR,
  [ErrorType.DATABASE_ERROR]: ErrorCategory.SYSTEM_ERROR,
  [ErrorType.CONNECTION_ERROR]: ErrorCategory.SYSTEM_ERROR
});

/**
 * Error Utility Functions
 */
class ErrorUtils {
  /**
   * Get HTTP status for error type
   */
  static getStatusForError(errorType) {
    return ErrorStatusMap[errorType] || HttpStatus.INTERNAL_SERVER_ERROR;
  }

  /**
   * Get category for error type
   */
  static getCategoryForError(errorType) {
    return ErrorCategoryMap[errorType] || ErrorCategory.SYSTEM_ERROR;
  }

  /**
   * Check if error is client error (4xx)
   */
  static isClientError(statusCode) {
    return statusCode >= 400 && statusCode < 500;
  }

  /**
   * Check if error is server error (5xx)
   */
  static isServerError(statusCode) {
    return statusCode >= 500;
  }

  /**
   * Get error severity based on status code
   */
  static getSeverityForStatus(statusCode) {
    if (statusCode >= 500) return ErrorSeverity.CRITICAL;
    if (statusCode >= 400) return ErrorSeverity.MEDIUM;
    return ErrorSeverity.LOW;
  }
}

module.exports = {
  HttpStatus,
  ErrorType,
  ErrorCategory,
  ErrorSeverity,
  ErrorMessage,
  SuccessMessage,
  ErrorStatusMap,
  ErrorCategoryMap,
  ErrorUtils
};