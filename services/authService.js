const { User } = require('../models');
const tokenService = require('./tokenService');

class AuthService {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Object} User and tokens
   */
  async register(userData) {
    try {
      const { email, password } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Create new user with only email and password
      const newUser = new User({
        email,
        password
        // firstName, lastName, schoolName, department will be set during onboarding
      });

      const savedUser = await newUser.save();

      // Generate tokens
      const tokens = tokenService.generateTokenPair(savedUser);

      // Save refresh token to user
      await savedUser.addRefreshToken(tokens.refreshToken);

      return {
        user: savedUser,
        tokens
      };
    } catch (error) {
      if (error.code === 11000) {
        throw new Error('User with this email already exists');
      }
      throw error;
    }
  }

  /**
   * Login user
   * @param {Object} credentials - Login credentials
   * @returns {Object} User and tokens
   */
  async login(credentials) {
    try {
      const { email, password } = credentials;

      // Find user with password
      const user = await User.findWithPassword({ email, isActive: true });
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Update last login
      await user.updateLastLogin();

      // Generate tokens
      const tokens = tokenService.generateTokenPair(user);

      // Save refresh token to user
      await user.addRefreshToken(tokens.refreshToken);

      // Remove password from response
      const userResponse = user.toJSON();

      return {
        user: userResponse,
        tokens
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Refresh access token
   * @param {string} refreshToken - Refresh token
   * @returns {Object} New tokens
   */
  async refreshToken(refreshToken) {
    try {
      // Verify refresh token
      const decoded = tokenService.verifyRefreshToken(refreshToken);

      // Find user and check if refresh token exists
      const user = await User.findById(decoded.userId);
      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      // Check if refresh token exists in user's refresh tokens
      const tokenExists = user.refreshTokens.some(
        tokenObj => tokenObj.token === refreshToken
      );
      
      if (!tokenExists) {
        throw new Error('Invalid refresh token');
      }

      // Remove old refresh token
      await user.removeRefreshToken(refreshToken);

      // Generate new tokens
      const tokens = tokenService.generateTokenPair(user);

      // Save new refresh token
      await user.addRefreshToken(tokens.refreshToken);

      return {
        tokens
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Logout user
   * @param {string} refreshToken - Refresh token to invalidate
   * @param {string} userId - User ID
   * @returns {boolean} Success status
   */
  async logout(refreshToken, userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Remove specific refresh token
      if (refreshToken) {
        await user.removeRefreshToken(refreshToken);
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Logout from all devices
   * @param {string} userId - User ID
   * @returns {boolean} Success status
   */
  async logoutAll(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Clear all refresh tokens
      await user.clearRefreshTokens();

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get user profile
   * @param {string} userId - User ID
   * @returns {Object} User profile
   */
  async getProfile(userId) {
    try {
      const user = await User.findById(userId);
      if (!user || !user.isActive) {
        throw new Error('User not found or inactive');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update user profile
   * @param {string} userId - User ID
   * @param {Object} updateData - Data to update
   * @returns {Object} Updated user
   */
  async updateProfile(userId, updateData) {
    try {
      const allowedUpdates = ['firstName', 'lastName'];
      const updates = {};

      // Filter allowed updates
      Object.keys(updateData).forEach(key => {
        if (allowedUpdates.includes(key)) {
          updates[key] = updateData[key];
        }
      });

      const user = await User.findByIdAndUpdate(
        userId,
        updates,
        { new: true, runValidators: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Change user password
   * @param {string} userId - User ID
   * @param {Object} passwordData - Current and new password
   * @returns {boolean} Success status
   */
  async changePassword(userId, passwordData) {
    try {
      const { currentPassword, newPassword } = passwordData;

      // Get user with password
      const user = await User.findWithPassword({ _id: userId });
      if (!user) {
        throw new Error('User not found');
      }

      // Verify current password
      const isCurrentPasswordValid = await user.comparePassword(currentPassword);
      if (!isCurrentPasswordValid) {
        throw new Error('Current password is incorrect');
      }

      // Update password
      user.password = newPassword;
      await user.save();

      // Clear all refresh tokens (logout from all devices)
      await user.clearRefreshTokens();

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Complete user profile after registration/login
   * @param {string} userId - User ID
   * @param {Object} profileData - Profile completion data
   * @returns {Object} Updated user
   */
  async completeProfile(userId, profileData) {
    try {
      const { firstName, lastName, schoolName, department } = profileData;

      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Complete the profile using the model method
      const updatedUser = await user.completeProfile({
        firstName,
        lastName,
        schoolName,
        department
      });

      return updatedUser;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Check if user profile is complete
   * @param {string} userId - User ID
   * @returns {Object} Profile status
   */
  async getProfileStatus(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      return {
        isComplete: user.profileCompleted,
        missingFields: this.getMissingProfileFields(user),
        completionPercentage: this.calculateProfileCompletion(user)
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get available departments
   * @returns {Array} List of available departments
   */
  getDepartments() {
    return [
      { value: 'Eczacılık', label: 'Eczacılık Fakültesi' },
      { value: 'Tıp Fakültesi', label: 'Tıp Fakültesi' }
    ];
  }

  /**
   * Private helper methods
   */
  getMissingProfileFields(user) {
    const missingFields = [];
    if (!user.firstName) missingFields.push('firstName');
    if (!user.lastName) missingFields.push('lastName');
    if (!user.schoolName) missingFields.push('schoolName');
    if (!user.department) missingFields.push('department');
    return missingFields;
  }

  calculateProfileCompletion(user) {
    const totalFields = 4; // firstName, lastName, schoolName, department
    const completedFields = [
      user.firstName,
      user.lastName,
      user.schoolName,
      user.department
    ].filter(field => field && field.trim().length > 0).length;
    
    return Math.round((completedFields / totalFields) * 100);
  }

  /**
   * Deactivate user account
   * @param {string} userId - User ID
   * @returns {boolean} Success status
   */
  async deactivateAccount(userId) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { isActive: false },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      // Clear all refresh tokens
      await user.clearRefreshTokens();

      return true;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new AuthService();