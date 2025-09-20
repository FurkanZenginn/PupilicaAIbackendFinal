const Joi = require('joi');
const { VALIDATION_RULES, DEPARTMENTS } = require('../constants');

/**
 * Abstract Validation Strategy
 * Implements Strategy Pattern for validation following OCP principle
 * New validation types can be added without modifying existing code
 */
class ValidationStrategy {
  validate(data) {
    throw new Error('validate method must be implemented by subclass');
  }
  
  getSchema() {
    throw new Error('getSchema method must be implemented by subclass');
  }
}

/**
 * User Registration Validation Strategy
 */
class RegisterValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      email: Joi.string()
        .email({ minDomainSegments: VALIDATION_RULES.EMAIL.MIN_DOMAIN_SEGMENTS })
        .required()
        .messages({
          'string.email': 'Please provide a valid email address',
          'any.required': 'Email is required'
        }),
      
      password: Joi.string()
        .min(VALIDATION_RULES.PASSWORD.MIN_LENGTH)
        .max(VALIDATION_RULES.PASSWORD.MAX_LENGTH)
        .required()
        .messages({
          'string.min': `Password must be at least ${VALIDATION_RULES.PASSWORD.MIN_LENGTH} characters long`,
          'string.max': `Password cannot exceed ${VALIDATION_RULES.PASSWORD.MAX_LENGTH} characters`,
          'any.required': 'Password is required'
        })
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * User Login Validation Strategy
 */
class LoginValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      email: Joi.string()
        .email()
        .required()
        .messages({
          'string.email': 'Please provide a valid email address',
          'any.required': 'Email is required'
        }),
      
      password: Joi.string()
        .required()
        .messages({
          'any.required': 'Password is required'
        })
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * Profile Update Validation Strategy
 */
class ProfileUpdateValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      firstName: Joi.string()
        .trim()
        .min(VALIDATION_RULES.NAME.MIN_LENGTH)
        .max(VALIDATION_RULES.NAME.MAX_LENGTH)
        .optional()
        .messages({
          'string.min': 'First name cannot be empty',
          'string.max': `First name cannot exceed ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`
        }),
      
      lastName: Joi.string()
        .trim()
        .min(VALIDATION_RULES.NAME.MIN_LENGTH)
        .max(VALIDATION_RULES.NAME.MAX_LENGTH)
        .optional()
        .messages({
          'string.min': 'Last name cannot be empty',
          'string.max': `Last name cannot exceed ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`
        })
    }).min(1).messages({
      'object.min': 'At least one field must be provided for update'
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * Complete Profile Validation Strategy
 */
class CompleteProfileValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      firstName: Joi.string()
        .trim()
        .min(VALIDATION_RULES.NAME.MIN_LENGTH)
        .max(VALIDATION_RULES.NAME.MAX_LENGTH)
        .required()
        .messages({
          'string.min': 'First name is required',
          'string.max': `First name cannot exceed ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`,
          'any.required': 'First name is required'
        }),
      
      lastName: Joi.string()
        .trim()
        .min(VALIDATION_RULES.NAME.MIN_LENGTH)
        .max(VALIDATION_RULES.NAME.MAX_LENGTH)
        .required()
        .messages({
          'string.min': 'Last name is required',
          'string.max': `Last name cannot exceed ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`,
          'any.required': 'Last name is required'
        }),
      
      schoolName: Joi.string()
        .trim()
        .min(VALIDATION_RULES.SCHOOL_NAME.MIN_LENGTH)
        .max(VALIDATION_RULES.SCHOOL_NAME.MAX_LENGTH)
        .required()
        .messages({
          'string.min': 'School name is required',
          'string.max': `School name cannot exceed ${VALIDATION_RULES.SCHOOL_NAME.MAX_LENGTH} characters`,
          'any.required': 'School name is required'
        }),
      
      department: Joi.string()
        .valid(DEPARTMENTS.EMPTY, DEPARTMENTS.PHARMACY, DEPARTMENTS.MEDICINE)
        .required()
        .messages({
          'any.only': `Department must be either ${DEPARTMENTS.PHARMACY} or ${DEPARTMENTS.MEDICINE}`,
          'any.required': 'Department is required'
        })
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * Password Change Validation Strategy
 */
class ChangePasswordValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      currentPassword: Joi.string()
        .required()
        .messages({
          'any.required': 'Current password is required'
        }),
      
      newPassword: Joi.string()
        .min(VALIDATION_RULES.PASSWORD.MIN_LENGTH)
        .max(VALIDATION_RULES.PASSWORD.MAX_LENGTH)
        .required()
        .messages({
          'string.min': `New password must be at least ${VALIDATION_RULES.PASSWORD.MIN_LENGTH} characters long`,
          'string.max': `New password cannot exceed ${VALIDATION_RULES.PASSWORD.MAX_LENGTH} characters`,
          'any.required': 'New password is required'
        }),
      
      confirmNewPassword: Joi.string()
        .valid(Joi.ref('newPassword'))
        .required()
        .messages({
          'any.only': 'New passwords do not match',
          'any.required': 'New password confirmation is required'
        })
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * Refresh Token Validation Strategy
 */
class RefreshTokenValidationStrategy extends ValidationStrategy {
  getSchema() {
    return Joi.object({
      refreshToken: Joi.string()
        .required()
        .messages({
          'any.required': 'Refresh token is required'
        })
    });
  }

  validate(data) {
    return this.getSchema().validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });
  }
}

/**
 * Validation Strategy Factory
 * Implements Factory Pattern to create validation strategies
 * Follows OCP - new strategies can be added without modifying existing code
 */
class ValidationStrategyFactory {
  static strategies = new Map([
    ['register', RegisterValidationStrategy],
    ['login', LoginValidationStrategy],
    ['updateProfile', ProfileUpdateValidationStrategy],
    ['completeProfile', CompleteProfileValidationStrategy],
    ['changePassword', ChangePasswordValidationStrategy],
    ['refreshToken', RefreshTokenValidationStrategy]
  ]);

  /**
   * Create validation strategy instance
   * @param {string} type - Validation strategy type
   * @returns {ValidationStrategy} Validation strategy instance
   */
  static createStrategy(type) {
    const StrategyClass = this.strategies.get(type);
    
    if (!StrategyClass) {
      throw new Error(`Unknown validation strategy: ${type}`);
    }
    
    return new StrategyClass();
  }

  /**
   * Register new validation strategy
   * @param {string} type - Strategy type
   * @param {Class} strategyClass - Strategy class
   */
  static registerStrategy(type, strategyClass) {
    this.strategies.set(type, strategyClass);
  }

  /**
   * Get all available strategy types
   * @returns {Array} Array of strategy types
   */
  static getAvailableStrategies() {
    return Array.from(this.strategies.keys());
  }
}

/**
 * Validation Context
 * Uses strategy pattern to validate data
 */
class ValidationContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  validate(data) {
    if (!this.strategy) {
      throw new Error('Validation strategy not set');
    }
    
    return this.strategy.validate(data);
  }
}

module.exports = {
  ValidationStrategy,
  ValidationStrategyFactory,
  ValidationContext,
  RegisterValidationStrategy,
  LoginValidationStrategy,
  ProfileUpdateValidationStrategy,
  CompleteProfileValidationStrategy,
  ChangePasswordValidationStrategy,
  RefreshTokenValidationStrategy
};