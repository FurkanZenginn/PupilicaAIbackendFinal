const { authService } = require('../services');
const { catchAsync } = require('../middleware/errorHandler');
const ResponseHelper = require('../utils/responseHelper');
const { SUCCESS_MESSAGES } = require('../constants');
const { AuthenticationError, NotFoundError } = require('../utils/errors');

/**
 * Account Controller
 * Handles account management operations
 * Following Single Responsibility Principle (SRP)
 */
class AccountController {
  /**
   * Change user password
   * PUT /api/auth/change-password
   */
  changePassword = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      const { currentPassword, newPassword } = req.body;
      
      await authService.changePassword(userId, {
        currentPassword,
        newPassword
      });

      return ResponseHelper.success(res, 'Password changed successfully. Please login again with your new password.');
    } catch (error) {
      if (error.message.includes('Current password is incorrect')) {
        throw new AuthenticationError('Current password is incorrect');
      }
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

  /**
   * Deactivate user account
   * DELETE /api/auth/account
   */
  deactivateAccount = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      await authService.deactivateAccount(userId);

      return ResponseHelper.success(res, SUCCESS_MESSAGES.ACCOUNT_DEACTIVATED);
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });
}

module.exports = new AccountController();