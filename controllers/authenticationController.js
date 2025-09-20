const { authService } = require('../services');
const { catchAsync } = require('../middleware/errorHandler');
const ResponseHelper = require('../utils/responseHelper');
const { SUCCESS_MESSAGES, ERROR_CODES, HTTP_STATUS } = require('../constants');
const { 
  AuthenticationError, 
  ConflictError, 
  NotFoundError 
} = require('../utils/errors');

/**
 * Authentication Controller
 * Handles user authentication operations only
 * Following Single Responsibility Principle (SRP)
 */
class AuthenticationController {
  /**
   * Register a new user
   * POST /api/auth/register
   */
  register = catchAsync(async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const result = await authService.register({ email, password });

      const responseData = {
        user: {
          id: result.user._id,
          email: result.user.email,
          firstName: result.user.firstName || '',
          lastName: result.user.lastName || '',
          fullName: result.user.fullName || '',
          isActive: result.user.isActive,
          createdAt: result.user.createdAt
        },
        tokens: result.tokens
      };

      return ResponseHelper.created(res, SUCCESS_MESSAGES.USER_REGISTERED, responseData);
    } catch (error) {
      if (error.message.includes('already exists')) {
        throw new ConflictError(error.message);
      }
      throw error;
    }
  });

  /**
   * Login user
   * POST /api/auth/login
   */
  login = catchAsync(async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const result = await authService.login({ email, password });

      const responseData = {
        user: {
          id: result.user._id,
          email: result.user.email,
          firstName: result.user.firstName || '',
          lastName: result.user.lastName || '',
          fullName: result.user.fullName || '',
          isActive: result.user.isActive,
          lastLogin: result.user.lastLogin
        },
        tokens: result.tokens
      };

      return ResponseHelper.success(res, SUCCESS_MESSAGES.USER_LOGGED_IN, responseData);
    } catch (error) {
      if (error.message.includes('Invalid email or password')) {
        throw new AuthenticationError('Invalid email or password');
      }
      throw error;
    }
  });

  /**
   * Health check for auth service
   * GET /api/auth/health
   */
  healthCheck = catchAsync(async (req, res) => {
    const responseData = {
      service: 'authentication',
      status: 'operational',
      timestamp: new Date().toISOString()
    };

    return ResponseHelper.success(res, 'Auth service is healthy', responseData);
  });

  /**
   * Get available departments
   * GET /api/auth/departments
   */
  getDepartments = catchAsync(async (req, res) => {
    try {
      const departments = authService.getDepartments();
      return ResponseHelper.success(res, 'Departments retrieved successfully', { departments });
    } catch (error) {
      throw error;
    }
  });
}

module.exports = new AuthenticationController();