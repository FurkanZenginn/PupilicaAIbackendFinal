const { authService } = require('../services');
const { catchAsync } = require('../middleware/errorHandler');
const { 
  AuthenticationError, 
  ConflictError, 
  NotFoundError,
  ValidationError 
} = require('../utils/errors');

class AuthController {
  /**
   * Register a new user
   * POST /api/auth/register
   */
  register = catchAsync(async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const result = await authService.register({
        email,
        password
      });

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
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
        }
      });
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

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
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
        }
      });
    } catch (error) {
      if (error.message.includes('Invalid email or password')) {
        throw new AuthenticationError('Invalid email or password');
      }
      throw error;
    }
  });

  /**
   * Refresh access token
   * POST /api/auth/refresh-token
   */
  refreshToken = catchAsync(async (req, res) => {
    try {
      const { refreshToken } = req.body;
      
      const result = await authService.refreshToken(refreshToken);

      res.status(200).json({
        success: true,
        message: 'Token refreshed successfully',
        data: result
      });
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

      res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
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

      res.status(200).json({
        success: true,
        message: 'Logged out from all devices successfully'
      });
    } catch (error) {
      throw error;
    }
  });

  /**
   * Get user profile
   * GET /api/auth/profile
   */
  getProfile = catchAsync(async (req, res) => {
    try {
      const userId = req.user.id;
      
      const user = await authService.getProfile(userId);

      res.status(200).json({
        success: true,
        message: 'Profile retrieved successfully',
        data: {
          user
        }
      });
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

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: {
          user: updatedUser
        }
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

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

      res.status(200).json({
        success: true,
        message: 'Password changed successfully. Please login again with your new password.'
      });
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

      res.status(200).json({
        success: true,
        message: 'Account deactivated successfully'
      });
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
    res.status(200).json({
      success: true,
      message: 'Current user retrieved successfully',
      data: {
        user: req.user
      }
    });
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

      res.status(200).json({
        success: true,
        message: 'Profile completed successfully',
        data: {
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
        }
      });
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

      res.status(200).json({
        success: true,
        message: 'Profile status retrieved successfully',
        data: {
          profileStatus,
          availableDepartments: authService.getDepartments()
        }
      });
    } catch (error) {
      if (error.message.includes('not found')) {
        throw new NotFoundError('User not found');
      }
      throw error;
    }
  });

  /**
   * Get available departments
   * GET /api/auth/departments
   */
  getDepartments = catchAsync(async (req, res) => {
    try {
      const departments = authService.getDepartments();

      res.status(200).json({
        success: true,
        message: 'Departments retrieved successfully',
        data: {
          departments
        }
      });
    } catch (error) {
      throw error;
    }
  });

  /**
   * Health check for auth service
   * GET /api/auth/health
   */
  healthCheck = catchAsync(async (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Auth service is healthy',
      data: {
        service: 'authentication',
        status: 'operational',
        timestamp: new Date().toISOString()
      }
    });
  });
}

module.exports = new AuthController();