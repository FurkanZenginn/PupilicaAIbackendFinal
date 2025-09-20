/**
 * Interface definitions for the application
 * Implements Interface Segregation Principle (ISP)
 * Following Dependency Inversion Principle (DIP)
 */

/**
 * User Repository Interface
 * Defines contract for user data access operations
 */
class IUserRepository {
  async findById(id) {
    throw new Error('findById method must be implemented');
  }

  async findByEmail(email) {
    throw new Error('findByEmail method must be implemented');
  }

  async create(userData) {
    throw new Error('create method must be implemented');
  }

  async updateById(id, updateData) {
    throw new Error('updateById method must be implemented');
  }

  async softDeleteById(id) {
    throw new Error('softDeleteById method must be implemented');
  }
}

/**
 * Authentication Service Interface
 * Defines contract for authentication operations
 */
class IAuthenticationService {
  async register(userData) {
    throw new Error('register method must be implemented');
  }

  async login(credentials) {
    throw new Error('login method must be implemented');
  }

  async logout(refreshToken, userId) {
    throw new Error('logout method must be implemented');
  }

  async refreshToken(refreshToken) {
    throw new Error('refreshToken method must be implemented');
  }
}

/**
 * Profile Service Interface
 * Separated from authentication for ISP compliance
 */
class IProfileService {
  async getProfile(userId) {
    throw new Error('getProfile method must be implemented');
  }

  async updateProfile(userId, updateData) {
    throw new Error('updateProfile method must be implemented');
  }

  async completeProfile(userId, profileData) {
    throw new Error('completeProfile method must be implemented');
  }

  async getProfileStatus(userId) {
    throw new Error('getProfileStatus method must be implemented');
  }
}

/**
 * Token Service Interface
 */
class ITokenService {
  generateAccessToken(payload) {
    throw new Error('generateAccessToken method must be implemented');
  }

  generateRefreshToken(payload) {
    throw new Error('generateRefreshToken method must be implemented');
  }

  verifyAccessToken(token) {
    throw new Error('verifyAccessToken method must be implemented');
  }

  verifyRefreshToken(token) {
    throw new Error('verifyRefreshToken method must be implemented');
  }
}

/**
 * Email Service Interface
 */
class IEmailService {
  async sendWelcomeEmail(userEmail, userName) {
    throw new Error('sendWelcomeEmail method must be implemented');
  }

  async sendPasswordResetEmail(userEmail, resetToken) {
    throw new Error('sendPasswordResetEmail method must be implemented');
  }

  async sendVerificationEmail(userEmail, verificationToken) {
    throw new Error('sendVerificationEmail method must be implemented');
  }
}

/**
 * AI Service Interface
 */
class IAIService {
  async chatCompletion(prompt, options) {
    throw new Error('chatCompletion method must be implemented');
  }

  async processWithTemplate(templateName, variables) {
    throw new Error('processWithTemplate method must be implemented');
  }

  async batchProcess(requests) {
    throw new Error('batchProcess method must be implemented');
  }

  getAnalytics() {
    throw new Error('getAnalytics method must be implemented');
  }
}

/**
 * Logging Service Interface
 */
class ILogger {
  info(message, meta = {}) {
    throw new Error('info method must be implemented');
  }

  error(message, meta = {}) {
    throw new Error('error method must be implemented');
  }

  warn(message, meta = {}) {
    throw new Error('warn method must be implemented');
  }

  debug(message, meta = {}) {
    throw new Error('debug method must be implemented');
  }
}

/**
 * Cache Service Interface
 */
class ICacheService {
  async get(key) {
    throw new Error('get method must be implemented');
  }

  async set(key, value, ttl) {
    throw new Error('set method must be implemented');
  }

  async delete(key) {
    throw new Error('delete method must be implemented');
  }

  async clear() {
    throw new Error('clear method must be implemented');
  }
}

/**
 * Database Connection Interface
 */
class IDatabaseConnection {
  async connect() {
    throw new Error('connect method must be implemented');
  }

  async disconnect() {
    throw new Error('disconnect method must be implemented');
  }

  getConnectionStatus() {
    throw new Error('getConnectionStatus method must be implemented');
  }
}

/**
 * Validation Service Interface
 */
class IValidationService {
  validate(data, schema) {
    throw new Error('validate method must be implemented');
  }

  getSchema(schemaName) {
    throw new Error('getSchema method must be implemented');
  }
}

module.exports = {
  IUserRepository,
  IAuthenticationService,
  IProfileService,
  ITokenService,
  IEmailService,
  IAIService,
  ILogger,
  ICacheService,
  IDatabaseConnection,
  IValidationService
};