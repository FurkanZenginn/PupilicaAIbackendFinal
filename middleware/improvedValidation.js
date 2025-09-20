const { ValidationStrategyFactory, ValidationContext } = require('../utils/validationStrategies');
const ResponseHelper = require('../utils/responseHelper');
const { ERROR_CODES } = require('../constants');

/**
 * Improved Validation Middleware
 * Uses Strategy Pattern and follows ISP
 * Provides better error handling and extensibility
 */
class ValidationMiddleware {
  /**
   * Create validation middleware using strategy pattern
   * @param {string} strategyType - Validation strategy type
   * @param {string} source - Data source (body, query, params)
   * @returns {Function} Express middleware function
   */
  static createValidator(strategyType, source = 'body') {
    return (req, res, next) => {
      try {
        // Get validation strategy
        const strategy = ValidationStrategyFactory.createStrategy(strategyType);
        const context = new ValidationContext(strategy);
        
        // Get data to validate
        const dataToValidate = req[source];
        
        // Perform validation
        const { error, value } = context.validate(dataToValidate);
        
        if (error) {
          const errorMessages = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message,
            value: detail.context?.value
          }));

          return ResponseHelper.validationError(
            res,
            'Validation failed',
            errorMessages
          );
        }

        // Replace original data with validated data
        req[source] = value;
        next();
      } catch (error) {
        return ResponseHelper.error(
          res,
          'Validation configuration error',
          ERROR_CODES.VALIDATION_ERROR,
          500
        );
      }
    };
  }

  /**
   * Validate multiple sources
   * @param {Object} validationConfig - Validation configuration
   * @returns {Function} Express middleware function
   */
  static createMultiSourceValidator(validationConfig) {
    return (req, res, next) => {
      const errors = [];
      
      try {
        for (const [source, strategyType] of Object.entries(validationConfig)) {
          const strategy = ValidationStrategyFactory.createStrategy(strategyType);
          const context = new ValidationContext(strategy);
          
          const { error, value } = context.validate(req[source]);
          
          if (error) {
            const sourceErrors = error.details.map(detail => ({
              source,
              field: detail.path.join('.'),
              message: detail.message,
              value: detail.context?.value
            }));
            errors.push(...sourceErrors);
          } else {
            req[source] = value;
          }
        }
        
        if (errors.length > 0) {
          return ResponseHelper.validationError(
            res,
            'Validation failed for multiple sources',
            errors
          );
        }
        
        next();
      } catch (error) {
        return ResponseHelper.error(
          res,
          'Validation configuration error',
          ERROR_CODES.VALIDATION_ERROR,
          500
        );
      }
    };
  }

  /**
   * Conditional validation middleware
   * @param {Function} condition - Condition function
   * @param {string} strategyType - Validation strategy type
   * @param {string} source - Data source
   * @returns {Function} Express middleware function
   */
  static createConditionalValidator(condition, strategyType, source = 'body') {
    return (req, res, next) => {
      if (!condition(req)) {
        return next();
      }
      
      return ValidationMiddleware.createValidator(strategyType, source)(req, res, next);
    };
  }

  /**
   * Custom validation middleware with custom logic
   * @param {Function} validationFunction - Custom validation function
   * @returns {Function} Express middleware function
   */
  static createCustomValidator(validationFunction) {
    return async (req, res, next) => {
      try {
        const result = await validationFunction(req);
        
        if (result.isValid) {
          // Apply any transformations
          if (result.transformedData) {
            Object.assign(req.body, result.transformedData);
          }
          next();
        } else {
          return ResponseHelper.validationError(
            res,
            result.message || 'Custom validation failed',
            result.errors || []
          );
        }
      } catch (error) {
        return ResponseHelper.error(
          res,
          'Custom validation error',
          ERROR_CODES.VALIDATION_ERROR,
          500
        );
      }
    };
  }
}

/**
 * Pre-configured validation middlewares
 * Using the new strategy-based approach
 */
const validationMiddleware = {
  // Authentication validations
  validateRegister: ValidationMiddleware.createValidator('register'),
  validateLogin: ValidationMiddleware.createValidator('login'),
  validateRefreshToken: ValidationMiddleware.createValidator('refreshToken'),
  
  // Profile validations
  validateUpdateProfile: ValidationMiddleware.createValidator('updateProfile'),
  validateCompleteProfile: ValidationMiddleware.createValidator('completeProfile'),
  
  // Account validations
  validateChangePassword: ValidationMiddleware.createValidator('changePassword'),
  
  // Multi-source validation example
  validateLoginWithHeaders: ValidationMiddleware.createMultiSourceValidator({
    body: 'login',
    headers: 'loginHeaders' // Would need to create this strategy
  }),
  
  // Conditional validation example
  validateProfileIfIncomplete: ValidationMiddleware.createConditionalValidator(
    (req) => !req.user?.profileCompleted,
    'completeProfile'
  )
};

module.exports = {
  ValidationMiddleware,
  validationMiddleware
};