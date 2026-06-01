/**
 * ContentGenerator
 * Core engine for generating single social media posts.
 * Orchestrates template building, variation application, and AI prompt assembly.
 */

import { CATEGORIES, SYSTEM_INSTRUCTION } from './prompts.js'
import { buildPrompt } from './templateEngine.js'
import { applyVariation } from './variationEngine.js'

/**
 * Generate a complete AI prompt for a single piece of content.
 *
 * @param {Object} params
 * @param {number} params.categoryId - The content category ID (1-30)
 * @param {string} params.platform - Target platform (Instagram, Facebook, TikTok, Email, In-Store Signage)
 * @param {Object} params.userProfile - Shop profile
 * @param {boolean} params.userProfile.exams_available - Whether the shop offers exams
 * @param {string} params.userProfile.brand_voice - Relatable, Clinical, Luxury, Trendy
 * @param {string} params.userProfile.business_type - Boutique, Family-focused, Clinical, Mobile
 * @param {string} [params.customContext] - Optional custom text (brand name, event, etc.)
 * @param {string} [params.variationRequest] - Optional: Short, Funny, Technical, Minimalist
 * @returns {Object} Structured prompt ready for AI
 */
export function generateContent(params) {
  const {
    categoryId,
    platform = 'Instagram',
    userProfile = {},
    customContext = '',
    variationRequest,
  } = params

  // Validate category
  const category = CATEGORIES.find((c) => c.id === categoryId)
  if (!category) {
    throw new Error(`Invalid categoryId: ${categoryId}. Must be between 1 and 30.`)
  }

  // Validate platform
  const validPlatforms = ['Instagram', 'Facebook', 'TikTok', 'Email', 'In-Store Signage']
  if (!validPlatforms.includes(platform)) {
    throw new Error(`Invalid platform: ${platform}. Must be one of: ${validPlatforms.join(', ')}`)
  }

  // Step 1: Build the base prompt
  const builtPrompt = buildPrompt({
    categoryId,
    platform,
    userProfile,
    customContext,
  })

  // Step 2: Apply variation (remix) if requested
  const result = applyVariation({
    builtPrompt,
    variationRequest,
    categoryId,
  })

  return result
}

/**
 * Generate content for multiple categories at once (batch mode)
 *
 * @param {Array<Object>} requests - Array of content request objects
 * @returns {Array<Object>} Array of generated prompts
 */
export function generateContentBatch(requests) {
  return requests.map((req) => generateContent(req))
}

/**
 * Get all available categories with their metadata
 * @returns {Array<Object>}
 */
export function getCategories() {
  return CATEGORIES.map(({ id, name, goal }) => ({ id, name, goal }))
}

/**
 * Get available tone/voice options
 * @returns {Object}
 */
export function getToneOptions() {
  return {
    Relatable: 'Relatable & Witty - Light, funny, insider humor',
    Clinical: 'Professional & Clinical - Authoritative, educational, trustworthy',
    Luxury: 'Luxury & Minimalist - Editorial, high-end, craftsmanship-focused',
    Trendy: 'Bold & Trendy - Energetic, fashion-forward, confident',
  }
}

/**
 * Get available variation options
 * @returns {Object}
 */
export function getVariationOptions() {
  return {
    Short: 'Single punchy sentence + 1 hashtag',
    Funny: 'Inject an optical inside joke into the intro',
    Technical: 'Replace lifestyle words with optical terminology',
    Minimalist: 'Ultra concise, minimum words needed',
  }
}

/**
 * Generate the final payload to send to an AI API
 *
 * @param {Object} contentResult - Result from generateContent()
 * @returns {Object} Payload ready for AI API call
 */
export function buildAIPayload(contentResult) {
  const messages = [
    {
      role: 'system',
      content: SYSTEM_INSTRUCTION,
    },
  ]

  // Add variation instructions if present
  let userPrompt = contentResult.prompt
  if (contentResult.variationInstructions) {
    userPrompt += '\n\nAdditional formatting instructions:\n'
    contentResult.variationInstructions.forEach((inst) => {
      userPrompt += `- ${inst}\n`
    })
  }

  messages.push({
    role: 'user',
    content: userPrompt,
  })

  return {
    model: 'gpt-4o',
    messages,
    temperature: 0.7,
    max_tokens: 500,
    metadata: {
      categoryId: contentResult.categoryId,
      categoryName: contentResult.categoryName,
      platform: contentResult.platform,
      tone: contentResult.tone,
      variation: contentResult.variation,
    },
  }
}

export default {
  generateContent,
  generateContentBatch,
  getCategories,
  getToneOptions,
  getVariationOptions,
  buildAIPayload,
}