/**
 * Dependency Injection Container
 * Implements Dependency Inversion Principle (DIP)
 * Manages application dependencies and their lifecycles
 */

class DependencyContainer {
  constructor() {
    this.dependencies = new Map();
    this.singletons = new Map();
  }

  /**
   * Register a dependency
   * @param {string} name - Dependency name
   * @param {Function|Object} factory - Factory function or object instance
   * @param {Object} options - Registration options
   */
  register(name, factory, options = {}) {
    const { singleton = false, interfaces = [] } = options;
    
    this.dependencies.set(name, {
      factory: typeof factory === 'function' ? factory : () => factory,
      singleton,
      interfaces,
      dependencies: options.dependencies || []
    });
  }

  /**
   * Register a singleton dependency
   * @param {string} name - Dependency name
   * @param {Function|Object} factory - Factory function or object instance
   * @param {Object} options - Registration options
   */
  registerSingleton(name, factory, options = {}) {
    this.register(name, factory, { ...options, singleton: true });
  }

  /**
   * Resolve a dependency
   * @param {string} name - Dependency name
   * @returns {Object} Resolved dependency instance
   */
  resolve(name) {
    const dependency = this.dependencies.get(name);
    
    if (!dependency) {
      throw new Error(`Dependency '${name}' not found`);
    }

    // Return singleton instance if already created
    if (dependency.singleton && this.singletons.has(name)) {
      return this.singletons.get(name);
    }

    // Resolve dependencies first
    const resolvedDependencies = {};
    for (const depName of dependency.dependencies) {
      resolvedDependencies[depName] = this.resolve(depName);
    }

    // Create instance
    const instance = dependency.factory(resolvedDependencies);

    // Store singleton instance
    if (dependency.singleton) {
      this.singletons.set(name, instance);
    }

    return instance;
  }

  /**
   * Check if dependency is registered
   * @param {string} name - Dependency name
   * @returns {boolean} True if registered
   */
  has(name) {
    return this.dependencies.has(name);
  }

  /**
   * Get all registered dependency names
   * @returns {Array} Array of dependency names
   */
  getRegisteredNames() {
    return Array.from(this.dependencies.keys());
  }

  /**
   * Clear all dependencies
   */
  clear() {
    this.dependencies.clear();
    this.singletons.clear();
  }

  /**
   * Create a child container with inherited dependencies
   * @returns {DependencyContainer} Child container
   */
  createChild() {
    const child = new DependencyContainer();
    
    // Copy dependencies from parent
    for (const [name, dependency] of this.dependencies) {
      child.dependencies.set(name, dependency);
    }
    
    return child;
  }
}

/**
 * Application Dependency Container
 * Pre-configured container with application dependencies
 */
class ApplicationContainer extends DependencyContainer {
  constructor() {
    super();
    this.setupDependencies();
  }

  setupDependencies() {
    // Core dependencies
    this.registerSingleton('config', () => require('../config'));
    this.registerSingleton('logger', () => require('../config/logger'));
    
    // Database
    this.registerSingleton('database', () => require('../config/database'));
    
    // Models
    this.register('userModel', () => require('../models/User'));
    
    // Repositories
    this.registerSingleton('userRepository', () => {
      const UserRepository = require('../repositories/userRepository');
      return UserRepository;
    });
    
    // Services
    this.registerSingleton('tokenService', () => {
      const TokenService = require('./tokenService');
      return TokenService;
    });
    
    this.registerSingleton('emailService', () => {
      const EmailService = require('./emailService');
      return EmailService;
    });
    
    this.registerSingleton('authService', (deps) => {
      const AuthService = require('./authService');
      return AuthService;
    }, {
      dependencies: ['userRepository', 'tokenService']
    });
    
    this.registerSingleton('aiService', () => {
      const AIService = require('./aiService');
      return AIService;
    });
    
    // AI Providers
    this.register('aiProviderManager', () => {
      const { AIProviderManager } = require('./aiProviders');
      return new AIProviderManager();
    });
    
    // Validation
    this.registerSingleton('validationService', () => {
      const { ValidationStrategyFactory } = require('../utils/validationStrategies');
      return ValidationStrategyFactory;
    });
    
    // Utilities
    this.registerSingleton('responseHelper', () => {
      const ResponseHelper = require('../utils/responseHelper');
      return ResponseHelper;
    });
  }

  /**
   * Initialize async dependencies
   */
  async initialize() {
    try {
      // Initialize database connection
      const database = this.resolve('database');
      await database.connect();
      
      // Initialize AI providers
      const aiProviderManager = this.resolve('aiProviderManager');
      const config = this.resolve('config');
      
      // Configure AI providers based on available API keys
      const providerConfigs = [];
      
      if (config.ai.gemini.enabled) {
        providerConfigs.push({ type: 'gemini', apiKey: config.ai.gemini.apiKey });
      }
      
      if (config.ai.openai.enabled) {
        providerConfigs.push({ type: 'openai', apiKey: config.ai.openai.apiKey });
      }
      
      if (config.ai.anthropic.enabled) {
        providerConfigs.push({ type: 'anthropic', apiKey: config.ai.anthropic.apiKey });
      }
      
      // Always add mock provider as fallback
      providerConfigs.push({ type: 'mock' });
      
      await aiProviderManager.initialize(providerConfigs);
      
      console.log('✅ Dependency container initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize dependency container:', error);
      throw error;
    }
  }
}

// Global application container instance
const container = new ApplicationContainer();

module.exports = {
  DependencyContainer,
  ApplicationContainer,
  container
};