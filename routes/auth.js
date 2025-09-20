const express = require('express');
const { authController } = require('../controllers');
const { 
  validationMiddleware, 
  authenticateToken, 
  authLimiter, 
  passwordLimiter,
  autoRefreshToken 
} = require('../middleware');

const router = express.Router();

/**
 * Public Routes (No authentication required)
 */

// Health check
router.get('/health', authController.healthCheck);

// Get available departments (public for registration forms)
router.get('/departments', authController.getDepartments);

// User registration
router.post('/register', 
  authLimiter,
  validationMiddleware.validateRegister,
  authController.register
);

// User login
router.post('/login', 
  authLimiter,
  validationMiddleware.validateLogin,
  authController.login
);

// Refresh access token
router.post('/refresh-token', 
  authLimiter,
  validationMiddleware.validateRefreshToken,
  authController.refreshToken
);

/**
 * Protected Routes (Authentication required)
 */

// Get current user info from token
router.get('/me', 
  authenticateToken,
  autoRefreshToken(),
  authController.getCurrentUser
);

// Get user profile
router.get('/profile', 
  authenticateToken,
  autoRefreshToken(),
  authController.getProfile
);

// Update user profile
router.put('/profile', 
  authenticateToken,
  validationMiddleware.validateUpdateProfile,
  authController.updateProfile
);

// Complete user profile (after registration/login)
router.post('/complete-profile',
  authenticateToken,
  validationMiddleware.validateCompleteProfile,
  authController.completeProfile
);

// Get profile completion status
router.get('/profile-status',
  authenticateToken,
  authController.getProfileStatus
);

// Change password
router.put('/change-password', 
  passwordLimiter,
  authenticateToken,
  validationMiddleware.validateChangePassword,
  authController.changePassword
);

// Logout (invalidate refresh token)
router.post('/logout', 
  authenticateToken,
  validationMiddleware.validateRefreshToken,
  authController.logout
);

// Logout from all devices
router.post('/logout-all', 
  authenticateToken,
  authController.logoutAll
);

// Deactivate account
router.delete('/account', 
  passwordLimiter,
  authenticateToken,
  authController.deactivateAccount
);

module.exports = router;