const { tokenService } = require('../services');
const { User } = require('../models');

/**
 * Authentication middleware to verify JWT tokens
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
        error: 'MISSING_TOKEN'
      });
    }

    const token = tokenService.extractTokenFromHeader(authHeader);
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token format.',
        error: 'INVALID_TOKEN_FORMAT'
      });
    }

    // Verify the token
    const decoded = tokenService.verifyAccessToken(token);
    
    // Check if user still exists and is active
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. User not found or inactive.',
        error: 'USER_NOT_FOUND'
      });
    }

    // Add user info to request object
    req.user = {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName
    };

    req.token = token;
    next();
  } catch (error) {
    let statusCode = 401;
    let errorCode = 'TOKEN_VERIFICATION_FAILED';
    let message = 'Access denied. Token verification failed.';

    if (error.message.includes('expired')) {
      errorCode = 'TOKEN_EXPIRED';
      message = 'Access denied. Token has expired.';
    } else if (error.message.includes('invalid')) {
      errorCode = 'INVALID_TOKEN';
      message = 'Access denied. Invalid token.';
    }

    return res.status(statusCode).json({
      success: false,
      message,
      error: errorCode
    });
  }
};

/**
 * Optional authentication middleware - doesn't fail if no token provided
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return next();
    }

    const token = tokenService.extractTokenFromHeader(authHeader);
    
    if (!token) {
      return next();
    }

    // Verify the token
    const decoded = tokenService.verifyAccessToken(token);
    
    // Check if user still exists and is active
    const user = await User.findById(decoded.userId);
    if (user && user.isActive) {
      req.user = {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName
      };
      req.token = token;
    }

    next();
  } catch (error) {
    // In optional auth, we don't fail on token errors
    next();
  }
};

/**
 * Middleware to check if user owns the resource
 * Should be used after authenticateToken
 * @param {string} paramName - Parameter name containing the user ID (default: 'userId')
 * @returns {Function} Express middleware function
 */
const requireOwnership = (paramName = 'userId') => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Authentication required.',
        error: 'AUTHENTICATION_REQUIRED'
      });
    }

    const resourceUserId = req.params[paramName];
    
    if (!resourceUserId) {
      return res.status(400).json({
        success: false,
        message: 'Bad request. User ID parameter missing.',
        error: 'MISSING_USER_ID_PARAM'
      });
    }

    if (req.user.id.toString() !== resourceUserId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only access your own resources.',
        error: 'INSUFFICIENT_PERMISSIONS'
      });
    }

    next();
  };
};

/**
 * Middleware to refresh token if it's about to expire
 * @param {number} bufferMinutes - Minutes before expiry to trigger refresh (default: 15)
 * @returns {Function} Express middleware function
 */
const autoRefreshToken = (bufferMinutes = 15) => {
  return async (req, res, next) => {
    try {
      if (!req.token) {
        return next();
      }

      const decoded = tokenService.decodeToken(req.token);
      const now = Math.floor(Date.now() / 1000);
      const bufferSeconds = bufferMinutes * 60;
      
      // Check if token expires within the buffer time
      if (decoded.exp - now <= bufferSeconds) {
        // Add header to suggest token refresh
        res.setHeader('X-Token-Refresh-Suggested', 'true');
      }

      next();
    } catch (error) {
      // If decode fails, just continue
      next();
    }
  };
};

module.exports = {
  authenticateToken,
  optionalAuth,
  requireOwnership,
  autoRefreshToken
};