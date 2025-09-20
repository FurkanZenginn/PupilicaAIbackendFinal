const AIService = require('../services/aiService');

describe('Gemini AI Integration', () => {
  // Only run these tests if GEMINI_API_KEY is set
  const geminiApiKey = process.env.GEMINI_API_KEY;
  
  if (!geminiApiKey) {
    test('should skip Gemini tests when API key is not set', () => {
      console.log('Skipping Gemini tests - GEMINI_API_KEY not set in environment variables');
      expect(true).toBe(true);
    });
    return;
  }

  let aiService;

  beforeAll(() => {
    aiService = new AIService();
  });

  test('should initialize Gemini client when API key is provided', () => {
    expect(aiService.geminiClient).toBeDefined();
    expect(aiService.providers.gemini).toBeDefined();
    expect(aiService.providers.gemini.key).toBe(geminiApiKey);
  });

  test('should include Gemini models in active models list', () => {
    const activeModels = aiService.getActiveModels();
    expect(activeModels).toContain('gemini-1.5-flash');
    expect(activeModels).toContain('gemini-1.0-pro');
  });

  // Note: Actual API calls are not tested to avoid consuming API quota during testing
  // These tests verify the structure and setup
});