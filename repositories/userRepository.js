const { User } = require('../models');
const logger = require('../config/logger');

/**
 * User Repository - Data Access Layer
 * Abstracts database operations from business logic
 */
class UserRepository {
  /**
   * Find user by ID
   */
  async findById(id) {
    try {
      return await User.findById(id);
    } catch (error) {
      logger.error('Error finding user by ID:', error);
      throw error;
    }
  }

  /**
   * Find user by email
   */
  async findByEmail(email) {
    try {
      return await User.findOne({ email, isActive: true });
    } catch (error) {
      logger.error('Error finding user by email:', error);
      throw error;
    }
  }

  /**
   * Find user with password (for authentication)
   */
  async findByEmailWithPassword(email) {
    try {
      return await User.findWithPassword({ email, isActive: true });
    } catch (error) {
      logger.error('Error finding user with password:', error);
      throw error;
    }
  }

  /**
   * Create new user
   */
  async create(userData) {
    try {
      const user = new User(userData);
      return await user.save();
    } catch (error) {
      logger.error('Error creating user:', error);
      throw error;
    }
  }

  /**
   * Update user by ID
   */
  async updateById(id, updateData) {
    try {
      return await User.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );
    } catch (error) {
      logger.error('Error updating user:', error);
      throw error;
    }
  }

  /**
   * Delete user (soft delete - set isActive to false)
   */
  async softDeleteById(id) {
    try {
      return await User.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
      );
    } catch (error) {
      logger.error('Error soft deleting user:', error);
      throw error;
    }
  }

  /**
   * Find users with pagination and filtering
   */
  async findWithPagination(filters = {}, options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = -1
      } = options;

      const skip = (page - 1) * limit;
      
      const query = { isActive: true, ...filters };
      
      const [users, total] = await Promise.all([
        User.find(query)
          .sort({ [sortBy]: sortOrder })
          .skip(skip)
          .limit(limit),
        User.countDocuments(query)
      ]);

      return {
        users,
        total,
        page,
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      };
    } catch (error) {
      logger.error('Error finding users with pagination:', error);
      throw error;
    }
  }

  /**
   * Add refresh token to user
   */
  async addRefreshToken(userId, token) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');
      
      return await user.addRefreshToken(token);
    } catch (error) {
      logger.error('Error adding refresh token:', error);
      throw error;
    }
  }

  /**
   * Remove refresh token from user
   */
  async removeRefreshToken(userId, token) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');
      
      return await user.removeRefreshToken(token);
    } catch (error) {
      logger.error('Error removing refresh token:', error);
      throw error;
    }
  }

  /**
   * Clear all refresh tokens for user
   */
  async clearAllRefreshTokens(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');
      
      return await user.clearRefreshTokens();
    } catch (error) {
      logger.error('Error clearing refresh tokens:', error);
      throw error;
    }
  }

  /**
   * Update last login timestamp
   */
  async updateLastLogin(userId) {
    try {
      return await User.findByIdAndUpdate(
        userId,
        { lastLogin: new Date() },
        { new: true }
      );
    } catch (error) {
      logger.error('Error updating last login:', error);
      throw error;
    }
  }

  /**
   * Get user statistics
   */
  async getUserStats() {
    try {
      const stats = await User.aggregate([
        {
          $group: {
            _id: null,
            totalUsers: { $sum: 1 },
            activeUsers: {
              $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
            },
            inactiveUsers: {
              $sum: { $cond: [{ $eq: ['$isActive', false] }, 1, 0] }
            }
          }
        }
      ]);

      return stats[0] || { totalUsers: 0, activeUsers: 0, inactiveUsers: 0 };
    } catch (error) {
      logger.error('Error getting user stats:', error);
      throw error;
    }
  }
}

module.exports = new UserRepository();