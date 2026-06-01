/**
 * AI Content Generation API Client
 * Calls the Supabase Edge Function for AI content generation.
 * Handles authentication, prompt building, and usage tracking.
 */

import { supabase } from '../supabase.js'
import { buildPrompt } from '../generator/templateEngine.js'
import { applyVariation } from '../generator/variationEngine.js'
import { CATEGORIES, SYSTEM_INSTRUCTION } from '../generator/prompts.js'

/**
 * Generate content via the Edge Function AI API.
 *
 * @param {Object} params
 * @param {number} params.categoryId - Category ID (1-30)
 * @param {string} params.platform - 'Instagram', 'Facebook', 'TikTok', 'Email', 'In-Store Signage'
 * @param {Object} [params.userProfile={}] - { exams_available, brand_voice, business_type }
 * @param {string} [params.customContext=''] - Custom text like brand name or event
 * @param {string} [params.variationRequest] - Optional: 'Short', 'Funny', 'Technical', 'Minimalist'
 * @param {string} [params.source='manual'] - 'manual', 'calendar', 'campaign'
 * @returns {Promise<{data: Object|null, error: Object|null}>}
 */
export async function generateContent(params) {
  const {
    categoryId,
    platform = 'Instagram',
    userProfile = {},
    customContext = '',
    variationRequest,
    source = 'manual',
  } = params

  try {
    // 1. Get current session for auth
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return { data: null, error: { code: 'UNAUTHORIZED', message: 'You must be logged in to generate content.' } }
    }

    // 2. Validate inputs
    const category = CATEGORIES.find((c) => c.id === categoryId)
    if (!category) {
      return { data: null, error: { code: 'INVALID_CATEGORY', message: `Category ${categoryId} not found.` } }
    }

    // 3. Build the prompt (client-side for UI preview, sent to Edge Function)
    const builtPrompt = buildPrompt({ categoryId, platform, userProfile, customContext })

    // 4. Apply variation instructions if requested
    const varied = applyVariation({ builtPrompt, variationRequest, categoryId })

    // 5. Call the Edge Function
    const { data: response, error: funcError } = await supabase.functions.invoke('generate-content', {
      body: {
        prompt: varied.prompt,
        systemInstruction: SYSTEM_INSTRUCTION,
        metadata: {
          categoryId,
          categoryName: category.name,
          platform,
          tone: builtPrompt.tone,
          variation: varied.variation || null,
          brandVoice: userProfile.brand_voice || 'Relatable',
          customContext,
        },
        source,
      },
    })

    if (funcError) {
      // Check for specific error codes
      if (funcError.message?.includes('LIMIT_REACHED') || funcError.context?.code === 'LIMIT_REACHED') {
        return {
          data: null,
          error: {
            code: 'LIMIT_REACHED',
            message: funcError.message || 'Generation limit reached. Upgrade your plan.',
            needsUpgrade: true,
          },
        }
      }

      return {
        data: null,
        error: {
          code: 'FUNCTION_ERROR',
          message: funcError.message || 'Failed to generate content. Please try again.',
        },
      }
    }

    if (response?.error) {
      return { data: null, error: response.error }
    }

    return { data: response.data, error: null }
  } catch (err) {
    console.error('generateContent API error:', err)
    return {
      data: null,
      error: {
        code: 'NETWORK_ERROR',
        message: 'Network error. Please check your connection and try again.',
      },
    }
  }
}

/**
 * Check generation availability (without making an API call)
 * Relies on cached subscription data from SubscriptionContext
 *
 * @param {Object} subscription - Subscription object from context
 * @returns {{ available: boolean, reason: string|null, remaining: number }}
 */
export function checkLocalAvailability(subscription) {
  if (!subscription) {
    return { available: false, reason: 'No subscription found', remaining: 0 }
  }

  if (subscription.status === 'canceled' || subscription.status === 'past_due') {
    return { available: false, reason: 'Payment required', remaining: 0 }
  }

  const remaining = subscription.monthly_generation_limit - subscription.monthly_generations_used

  if (remaining <= 0) {
    return {
      available: false,
      reason: 'Generation limit reached for this month',
      remaining: 0,
    }
  }

  return { available: true, reason: null, remaining }
}

/**
 * Generate a batch of content items
 * @param {Array<Object>} requests - Array of generation request objects
 * @returns {Promise<Array<{data: Object|null, error: Object|null}>>}
 */
export async function generateContentBatch(requests) {
  const results = []
  for (const req of requests) {
    const result = await generateContent(req)
    results.push(result)
    // Small delay between requests to avoid rate limits
    if (requests.length > 1) {
      await new Promise((r) => setTimeout(r, 200))
    }
  }
  return results
}

/**
 * Save generated content to the user's library
 */
export async function saveToLibrary(content) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('saved_content')
    .insert({
      user_id: user.id,
      title: content.categoryName || 'Untitled',
      content_text: content.text,
      platform: content.platform || 'Instagram',
      category_id: content.categoryId,
      category_name: content.categoryName,
      tone: content.tone,
      hashtags: content.hashtags || [],
    })
    .select()
    .single()

  return { data, error }
}