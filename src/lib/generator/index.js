/**
 * Content Generator - Optical Social Studio
 *
 * Core engine exports for generating AI-powered social media content
 * for independent optical shops.
 *
 * Modules:
 * - contentGenerator: Single post generation
 * - calendarGenerator: 30-day content calendar generation
 * - campaignGenerator: Multi-platform campaign generation
 * - templateEngine: Prompt building & placeholders
 * - variationEngine: Content remixing (Short, Funny, Technical)
 * - prompts: All prompt templates and configuration data
 */

export { generateContent, generateContentBatch, getCategories, getToneOptions, getVariationOptions, buildAIPayload } from './contentGenerator.js'
export { generateCalendar } from './calendarGenerator.js'
export { generateCampaign, getCampaignThemes } from './campaignGenerator.js'
export { buildPrompt, buildCampaignPrompt, getCTA, resolveTone } from './templateEngine.js'
export { applyShortVariation, applyFunnyVariation, applyTechnicalVariation } from './variationEngine.js'
export {
  CATEGORIES,
  TONES,
  SYSTEM_INSTRUCTION,
  BRAND_VOICE_TONE_MAP,
  DISTRIBUTION_STRATEGY,
  FREQUENCY_MODELS,
  CAMPAIGN_THEMES,
  PLATFORM_SPECS,
} from './prompts.js'

/**
 * Type definitions for the generator
 * @typedef {Object} UserProfile
 * @property {boolean} exams_available
 * @property {string} brand_voice - 'Relatable' | 'Clinical' | 'Luxury' | 'Trendy'
 * @property {string} business_type - 'Boutique' | 'Family-focused' | 'Clinical' | 'Mobile'
 * @property {string} [shop_name]
 * @property {string} [location]

 * @typedef {Object} GeneratedContent
 * @property {number} categoryId
 * @property {string} categoryName
 * @property {string} goal
 * @property {string} prompt
 * @property {string} platform
 * @property {string} tone
 * @property {string|null} variation
 * @property {string[]} [variationInstructions]
 */