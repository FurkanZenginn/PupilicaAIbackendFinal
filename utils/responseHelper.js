const { HTTP_STATUS } = require('../constants');

/**
 * Response Helper Utility
 * Eliminates duplicate response patterns and ensures consistency
 * Follows DRY (Don't Repeat Yourself) principle
 */
class ResponseHelper {
  /**
   * Send success response
   * @param {Object} res - Express response object
   * @param {string} message - Success message
   * @param {Object} data - Response data
   * @param {number} statusCode - HTTP status code
   * @param {Object} meta - Additional metadata
   */
  static success(res, message, data = null, statusCode = HTTP_STATUS.OK, meta = {}) {
    const response = {
      success: true,
      message,
      ...(data && { data }),
      ...(Object.keys(meta).length > 0 && { meta }),
      timestamp: new Date().toISOString()
    };

    return res.status(statusCode).json(response);
  }

  /**
   * Send error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   * @param {string} errorCode - Error code
   * @param {number} statusCode - HTTP status code
   * @param {Object} details - Error details
   */
  static error(res, message, errorCode = null, statusCode = HTTP_STATUS.BAD_REQUEST, details = null) {
    const response = {
      success: false,
      message,
      ...(errorCode && { error: errorCode }),
      ...(details && { details }),
      timestamp: new Date().toISOString()
    };

    return res.status(statusCode).json(response);
  }

  /**
   * Send validation error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   * @param {Array} errors - Validation errors array
   */
  static validationError(res, message, errors = []) {
    return this.error(res, message, 'VALIDATION_ERROR', HTTP_STATUS.BAD_REQUEST, { errors });
  }

  /**
   * Send authentication error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   * @param {string} errorCode - Specific auth error code
   */
  static authError(res, message, errorCode = 'AUTHENTICATION_ERROR') {
    return this.error(res, message, errorCode, HTTP_STATUS.UNAUTHORIZED);
  }

  /**
   * Send authorization error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   */
  static authorizationError(res, message = 'Access denied') {
    return this.error(res, message, 'AUTHORIZATION_ERROR', HTTP_STATUS.FORBIDDEN);
  }

  /**
   * Send not found error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   */
  static notFound(res, message = 'Resource not found') {
    return this.error(res, message, 'NOT_FOUND_ERROR', HTTP_STATUS.NOT_FOUND);
  }

  /**
   * Send conflict error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   */
  static conflict(res, message = 'Resource conflict') {
    return this.error(res, message, 'CONFLICT_ERROR', HTTP_STATUS.CONFLICT);
  }

  /**
   * Send rate limit error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   * @param {number} retryAfter - Retry after seconds
   */
  static rateLimitError(res, message, retryAfter = null) {
    const details = retryAfter ? { retryAfter } : null;
    return this.error(res, message, 'RATE_LIMIT_ERROR', HTTP_STATUS.TOO_MANY_REQUESTS, details);
  }

  /**
   * Send internal server error response
   * @param {Object} res - Express response object
   * @param {string} message - Error message
   */
  static internalError(res, message = 'Internal server error') {
    return this.error(res, message, 'INTERNAL_SERVER_ERROR', HTTP_STATUS.INTERNAL_SERVER_ERROR);
  }

  /**
   * Send paginated response
   * @param {Object} res - Express response object
   * @param {string} message - Success message
   * @param {Array} items - Data items
   * @param {Object} pagination - Pagination info
   */
  static paginated(res, message, items, pagination) {
    const meta = {
      pagination: {
        page: pagination.page,
        pages: pagination.pages,
        total: pagination.total,
        hasNext: pagination.hasNext,
        hasPrev: pagination.hasPrev
      }
    };

    return this.success(res, message, { items }, HTTP_STATUS.OK, meta);
  }

  /**
   * Send created response
   * @param {Object} res - Express response object
   * @param {string} message - Success message
   * @param {Object} data - Created resource data
   */
  static created(res, message, data) {
    return this.success(res, message, data, HTTP_STATUS.CREATED);
  }

  /**
   * Send accepted response (for async operations)
   * @param {Object} res - Express response object
   * @param {string} message - Success message
   * @param {Object} data - Operation details
   */
  static accepted(res, message, data) {
    return this.success(res, message, data, HTTP_STATUS.ACCEPTED);
  }

  /**
   * Send no content response
   * @param {Object} res - Express response object
   */
  static noContent(res) {
    return res.status(204).send();
  }
}

module.exports = ResponseHelper;