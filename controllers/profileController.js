const { authService } = require('../services');
const { catchAsync } = require('../middleware/errorHandler');
const ResponseHelper = require('../utils/responseHelper');
const { SUCCESS_MESSAGES, ERROR_CODES, HTTP_STATUS } = require('../constants');
const { NotFoundError } = require('../utils/errors');

/**
 * Profile Controller
 * Handles user profile related operations
 * Following Single Responsibility Principle (SRP)
 */
class ProfileController {
  /**
   * Get user profile
   * GET /api/auth/profile
   */
  getProfile = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await authService.getProfile(userId);

      return ResponseHelper.success(res, 'Profile retrieved successfully', { user });
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User profile not found');
      }
      throw error;
    }
  });

  /**
   * Update user profile
   * PUT /api/auth/profile
   */
  updateProfile = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      const updateData = req.body;
      
      const updatedUser = await authService.updateProfile(userId, updateData);

      return ResponseHelper.success(res, SUCCESS_MESSAGES.PROFILE_UPDATED, { user: updatedUser });
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

  /**
   * Complete user profile
   * POST /api/auth/complete-profile
   */
  completeProfile = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      const { firstName, lastName, schoolName, department } = req.body;
      
      const updatedUser = await authService.completeProfile(userId, {
        firstName,
        lastName,
        schoolName,
        department
      });

      const responseData = {
        user: {
          id: updatedUser._id,
          email: updatedUser.email,
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          schoolName: updatedUser.schoolName,
          department: updatedUser.department,
          fullName: updatedUser.fullName,
          profileCompleted: updatedUser.profileCompleted,
          isActive: updatedUser.isActive,
          createdAt: updatedUser.createdAt,
          updatedAt: updatedUser.updatedAt
        }
      };

      return ResponseHelper.success(res, SUCCESS_MESSAGES.PROFILE_COMPLETED, responseData);
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

  /**
   * Get profile completion status
   * GET /api/auth/profile-status
   */
  getProfileStatus = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      const profileStatus = await authService.getProfileStatus(userId);
      const availableDepartments = authService.getDepartments();

      const responseData = {
        profileStatus,
        availableDepartments
      };

      return ResponseHelper.success(res, 'Profile status retrieved successfully', responseData);
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

  /**
   * Get current user info from token
   * GET /api/auth/me
   */
  getCurrentUser = catchAsync(async (req, res) => {
    return ResponseHelper.success(res, 'Current user retrieved successfully', { user: req.user });
  });
}

module.exports = new ProfileController();