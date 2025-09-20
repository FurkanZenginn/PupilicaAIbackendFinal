const logger = require('../config/logger');
const { AI_CONFIG } = require('../constants');

// Import Google Generative AI (will be available after npm install)
let GoogleGenerativeAI;
try {
  const { GoogleGenerativeAI: GeminiAI } = require('@google/generative-ai');
  GoogleGenerativeAI = GeminiAI;
} catch (error) {
  logger.warn('Google Generative AI library not found. Install with: npm install @google/generative-ai');
}

/**
 * Abstract AI Provider Interface
 * Defines the contract that all AI providers must implement
 */
class AIProvider {
  async chat(prompt, options = {}) {
    throw new Error('chat method must be implemented by subclass');
  }
  
  async validateApiKey() {
    throw new Error('validateApiKey method must be implemented by subclass');
  }
  
  getModels() {
    throw new Error('getModels method must be implemented by subclass');
  }
  
  getName() {
    throw new Error('getName method must be implemented by subclass');
  }
}

/**
 * OpenAI Provider Implementation
 */
class OpenAIProvider extends AIProvider {
  constructor(apiKey) {
    super();
    this.apiKey = apiKey;
    this.endpoint = 'https://api.openai.com/v1';
    this.models = [AI_CONFIG.MODELS.GPT_4, AI_CONFIG.MODELS.GPT_3_5_TURBO];
  }

  getName() {
    return 'OpenAI';
  }

  getModels() {
    return this.models;
  }

  async validateApiKey() {
    if (!this.apiKey) {
      throw new Error('OpenAI API key is required');
    }
    // In production, make a test API call to validate the key
    return true;
  }

  async chat(prompt, options = {}) {
    const {
      model = AI_CONFIG.MODELS.GPT_3_5_TURBO,
      temperature = AI_CONFIG.DEFAULT_TEMPERATURE,
      maxTokens = AI_CONFIG.DEFAULT_MAX_TOKENS
    } = options;

    try {
      await this.validateApiKey();
      
      // Simulate API call (replace with actual OpenAI API call in production)
      const response = await this.makeAPICall({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature,
        max_tokens: maxTokens
      });

      return {
        content: response.content,
        model: response.model,
        tokensUsed: response.usage?.total_tokens || 0,
        estimatedCost: this.calculateCost(response.usage?.total_tokens || 0, model),
        provider: this.getName()
      };
    } catch (error) {
      logger.error('OpenAI API Error:', error);
      throw new Error(`OpenAI service error: ${error.message}`);
    }
  }

  async makeAPICall(params) {
    // Simulate API response (replace with actual fetch call in production)
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      content: `OpenAI Response for: "${params.messages[0].content.substring(0, 50)}..."\n\nThis is a simulated OpenAI response. Model: ${params.model}`,
      model: params.model,
      usage: {
        total_tokens: Math.floor(Math.random() * 500) + 100
      }
    };
  }

  calculateCost(tokens, model) {
    const rates = {
      [AI_CONFIG.MODELS.GPT_4]: 0.00003,
      [AI_CONFIG.MODELS.GPT_3_5_TURBO]: 0.000002
    };
    return (tokens * (rates[model] || rates[AI_CONFIG.MODELS.GPT_3_5_TURBO]));
  }
}

/**
 * Anthropic Provider Implementation
 */
class AnthropicProvider extends AIProvider {
  constructor(apiKey) {
    super();
    this.apiKey = apiKey;
    this.endpoint = 'https://api.anthropic.com/v1';
    this.models = [AI_CONFIG.MODELS.CLAUDE_3_SONNET, AI_CONFIG.MODELS.CLAUDE_3_HAIKU];
  }

  getName() {
    return 'Anthropic';
  }

  getModels() {
    return this.models;
  }

  async validateApiKey() {
    if (!this.apiKey) {
      throw new Error('Anthropic API key is required');
    }
    return true;
  }

  async chat(prompt, options = {}) {
    const {
      model = AI_CONFIG.MODELS.CLAUDE_3_HAIKU,
      temperature = AI_CONFIG.DEFAULT_TEMPERATURE,
      maxTokens = AI_CONFIG.DEFAULT_MAX_TOKENS
    } = options;

    try {
      await this.validateApiKey();
      
      const response = await this.makeAPICall({
        model,
        prompt,
        temperature,
        max_tokens: maxTokens
      });

      return {
        content: response.content,
        model: response.model,
        tokensUsed: response.usage?.total_tokens || 0,
        estimatedCost: this.calculateCost(response.usage?.total_tokens || 0, model),
        provider: this.getName()
      };
    } catch (error) {
      logger.error('Anthropic API Error:', error);
      throw new Error(`Anthropic service error: ${error.message}`);
    }
  }

  async makeAPICall(params) {
    // Simulate API response
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      content: `Anthropic Claude Response for: "${params.prompt.substring(0, 50)}..."\n\nThis is a simulated Claude response. Model: ${params.model}`,
      model: params.model,
      usage: {
        total_tokens: Math.floor(Math.random() * 400) + 120
      }
    };
  }

  calculateCost(tokens, model) {
    const rates = {
      [AI_CONFIG.MODELS.CLAUDE_3_SONNET]: 0.000015,
      [AI_CONFIG.MODELS.CLAUDE_3_HAIKU]: 0.00001
    };
    return (tokens * (rates[model] || rates[AI_CONFIG.MODELS.CLAUDE_3_HAIKU]));
  }
}

/**
 * Gemini Provider Implementation
 */
class GeminiProvider extends AIProvider {
  constructor(apiKey) {
    super();
    this.apiKey = apiKey;
    this.baseUrl = AI_CONFIG.GEMINI_CONFIG.BASE_URL;
    this.models = [
      AI_CONFIG.MODELS.GEMINI_2_5_FLASH,
      AI_CONFIG.MODELS.GEMINI_1_5_PRO,
      AI_CONFIG.MODELS.GEMINI_1_5_FLASH
    ];
  }

  getName() {
    return 'Gemini';
  }

  getModels() {
    return this.models;
  }

  async validateApiKey() {
    if (!this.apiKey) {
      throw new Error('Gemini API key is required');
    }
    return true;
  }

  async chat(prompt, options = {}) {
    const {
      model = AI_CONFIG.MODELS.GEMINI_2_5_FLASH,
      temperature = AI_CONFIG.DEFAULT_TEMPERATURE,
      maxTokens = AI_CONFIG.GEMINI_CONFIG.MAX_TOKENS
    } = options;

    try {
      await this.validateApiKey();
      
      const response = await this.makeAPICall({
        model,
        prompt,
        temperature,
        maxTokens
      });

      return {
        content: response.content,
        model: response.model,
        tokensUsed: response.usage?.total_tokens || 0,
        estimatedCost: this.calculateCost(response.usage?.total_tokens || 0, model),
        provider: this.getName(),
        safetyRatings: response.safetyRatings || []
      };
    } catch (error) {
      logger.error('Gemini API Error:', error);
      throw new Error(`Gemini service error: ${error.message}`);
    }
  }

  async makeAPICall(params) {
    try {
      // Check if Google Generative AI is available
      if (GoogleGenerativeAI && this.apiKey) {
        // Use actual Gemini API
        const genAI = new GoogleGenerativeAI(this.apiKey);
        const model = genAI.getGenerativeModel({ model: params.model });
        
        const result = await model.generateContent({
          contents: [{
            parts: [{ text: params.prompt }]
          }],
          generationConfig: {
            temperature: params.temperature,
            maxOutputTokens: params.maxTokens,
            topP: 0.8,
            topK: 10
          }
        });
        
        const response = await result.response;
        const text = response.text();
        
        return {
          content: text,
          model: params.model,
          usage: {
            total_tokens: this.estimateTokens(params.prompt + text)
          },
          safetyRatings: response.candidates?.[0]?.safetyRatings || []
        };
      } else {
        // Fallback to simulation
        await new Promise(resolve => setTimeout(resolve, 400));
        
        return {
          content: `Gemini ${params.model} Response for: "${params.prompt.substring(0, 50)}..."

This is a simulated Gemini response. To use real Gemini API:
1. Install: npm install @google/generative-ai
2. Add GEMINI_API_KEY to your .env file
3. Get your API key from: https://aistudio.google.com/app/apikey

Model: ${params.model}
Temperature: ${params.temperature}
Max Tokens: ${params.maxTokens}`,
          model: params.model,
          usage: {
            total_tokens: Math.floor(Math.random() * 300) + 150
          },
          safetyRatings: [
            { category: 'HARM_CATEGORY_HATE_SPEECH', probability: 'NEGLIGIBLE' },
            { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', probability: 'NEGLIGIBLE' },
            { category: 'HARM_CATEGORY_HARASSMENT', probability: 'NEGLIGIBLE' },
            { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', probability: 'NEGLIGIBLE' }
          ]
        };
      }
    } catch (error) {
      logger.error('Gemini API Error:', error);
      throw new Error(`Gemini API request failed: ${error.message}`);
    }
  }

  calculateCost(tokens, model) {
    // Gemini 2.5 Flash is free up to a certain limit
    const rates = {
      [AI_CONFIG.MODELS.GEMINI_2_5_FLASH]: 0, // Free tier
      [AI_CONFIG.MODELS.GEMINI_1_5_PRO]: 0.00000125, // $1.25 per 1M tokens
      [AI_CONFIG.MODELS.GEMINI_1_5_FLASH]: 0.000000075 // $0.075 per 1M tokens
    };
    return (tokens * (rates[model] || 0));
  }

  /**
   * Estimate token count (rough approximation)
   */
  estimateTokens(text) {
    // Rough estimation: 1 token ≈ 4 characters for most languages
    return Math.ceil(text.length / 4);
  }

  /**
   * Create proper Gemini API request payload
   */
  createRequestPayload(prompt, options = {}) {
    const {
      temperature = AI_CONFIG.DEFAULT_TEMPERATURE,
      maxTokens = AI_CONFIG.GEMINI_CONFIG.MAX_TOKENS
    } = options;

    return {
      contents: [{
        parts: [{ text: prompt }]
      }],
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
        topP: 0.8,
        topK: 10
      },
      safetySettings: Object.entries(AI_CONFIG.GEMINI_CONFIG.SAFETY_SETTINGS).map(
        ([category, threshold]) => ({
          category: `HARM_CATEGORY_${category}`,
          threshold
        })
      )
    };
  }
}

/**
 * Mock Provider for Testing
 */
class MockAIProvider extends AIProvider {
  getName() {
    return 'Mock';
  }

  getModels() {
    return ['mock-model'];
  }

  async validateApiKey() {
    return true;
  }

  async chat(prompt, options = {}) {
    return {
      content: `Mock response for: ${prompt.substring(0, 50)}...`,
      model: 'mock-model',
      tokensUsed: 100,
      estimatedCost: 0.001,
      provider: this.getName()
    };
  }
}

/**
 * AI Provider Factory
 * Implements Factory Pattern to create AI provider instances
 * Follows OCP - new providers can be added without modifying existing code
 */
class AIProviderFactory {
  static providers = new Map([
    ['openai', OpenAIProvider],
    ['anthropic', AnthropicProvider],
    ['gemini', GeminiProvider],
    ['mock', MockAIProvider]
  ]);

  /**
   * Create AI provider instance
   * @param {string} type - Provider type
   * @param {string} apiKey - API key for the provider
   * @returns {AIProvider} AI provider instance
   */
  static createProvider(type, apiKey = null) {
    const ProviderClass = this.providers.get(type.toLowerCase());
    
    if (!ProviderClass) {
      throw new Error(`Unknown AI provider: ${type}`);
    }
    
    return new ProviderClass(apiKey);
  }

  /**
   * Register new AI provider
   * @param {string} type - Provider type
   * @param {Class} providerClass - Provider class
   */
  static registerProvider(type, providerClass) {
    this.providers.set(type.toLowerCase(), providerClass);
  }

  /**
   * Get all available provider types
   * @returns {Array} Array of provider types
   */
  static getAvailableProviders() {
    return Array.from(this.providers.keys());
  }

  /**
   * Create multiple providers with fallback support
   * @param {Array} providerConfigs - Array of provider configurations
   * @returns {Array} Array of AI provider instances
   */
  static createProviders(providerConfigs) {
    return providerConfigs.map(config => {
      try {
        return this.createProvider(config.type, config.apiKey);
      } catch (error) {
        logger.warn(`Failed to create provider ${config.type}:`, error.message);
        return null;
      }
    }).filter(provider => provider !== null);
  }
}

/**
 * AI Provider Manager
 * Manages multiple AI providers and implements intelligent routing
 */
class AIProviderManager {
  constructor() {
    this.providers = [];
    this.primaryProvider = null;
  }

  /**
   * Initialize providers
   * @param {Array} providerConfigs - Provider configurations
   */
  async initialize(providerConfigs) {
    this.providers = AIProviderFactory.createProviders(providerConfigs);
    
    if (this.providers.length === 0) {
      throw new Error('No AI providers available');
    }
    
    this.primaryProvider = this.providers[0];
    logger.info(`Initialized ${this.providers.length} AI providers`);
  }

  /**
   * Get provider by type
   * @param {string} type - Provider type
   * @returns {AIProvider} AI provider instance
   */
  getProvider(type = null) {
    if (!type) {
      return this.primaryProvider;
    }
    
    return this.providers.find(provider => 
      provider.getName().toLowerCase() === type.toLowerCase()
    );
  }

  /**
   * Chat with automatic fallback
   * @param {string} prompt - Chat prompt
   * @param {Object} options - Chat options
   * @returns {Object} Chat response
   */
  async chatWithFallback(prompt, options = {}) {
    const errors = [];
    
    for (const provider of this.providers) {
      try {
        return await provider.chat(prompt, options);
      } catch (error) {
        errors.push({ provider: provider.getName(), error: error.message });
        logger.warn(`Provider ${provider.getName()} failed:`, error.message);
      }
    }
    
    throw new Error(`All AI providers failed: ${errors.map(e => `${e.provider}: ${e.error}`).join(', ')}`);
  }

  /**
   * Get available models from all providers
   * @returns {Object} Models grouped by provider
   */
  getAllModels() {
    return this.providers.reduce((acc, provider) => {
      acc[provider.getName()] = provider.getModels();
      return acc;
    }, {});
  }
}

module.exports = {
  AIProvider,
  OpenAIProvider,
  AnthropicProvider,
  GeminiProvider,
  MockAIProvider,
  AIProviderFactory,
  AIProviderManager
};