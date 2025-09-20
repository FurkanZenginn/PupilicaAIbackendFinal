const { authService } = require('../services');
const { catchAsync } = require('../middleware/errorHandler');
const ResponseHelper = require('../utils/responseHelper');
const { SUCCESS_MESSAGES } = require('../constants');
const { AuthenticationError, NotFoundError } = require('../utils/errors');

/**
 * Token Controller
 * Handles token-related operations
 * Following Single Responsibility Principle (SRP)
 */
class TokenController {
  /**
   * Refresh access token
   * POST /api/auth/refresh-token
   */
  refreshToken = catchAsync(async (req, res) => {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refreshToken(refreshToken);

      return ResponseHelper.success(res, SUCCESS_MESSAGES.TOKEN_REFRESHED, result);
    } catch (error) {
      if (error.message.includes('Invalid refresh token') || 
          error.message.includes('expired') ||
          error.message.includes('User not found')) {
        throw new AuthenticationError('Invalid or expired refresh token');
      }
      throw error;
    }
  });

  /**
   * Logout user
   * POST /api/auth/logout
   */
  logout = catchAsync(async (req, res) => {
    try {
      const { refreshToken } = req.body;
      const userId = req.user.id;
      
      await authService.logout(refreshToken, userId);

      return ResponseHelper.success(res, SUCCESS_MESSAGES.USER_LOGGED_OUT);
    } catch (error) {
      throw error;
    }
  });

  /**
   * Logout from all devices
   * POST /api/auth/logout-all
   */
  logoutAll = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      await authService.logoutAll(userId);

      return ResponseHelper.success(res, 'Logged out from all devices successfully');
    } catch (error) {
      throw error;
    }
  });
}

module.exports = new TokenController();