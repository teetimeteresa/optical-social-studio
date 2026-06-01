/**
 * Content Generation Guard
 * Middleware that checks subscription limits before allowing generation.
 * Wraps the core generateContent function with feature access control.
 */

import { checkFeatureAccess } from '../featureAccess.js'
import { getSubscription } from '../db/subscriptions.js'
import { generateContent } from './contentGenerator.js'

/**
 * Generate content with subscription enforcement
 *
 * @param {Object} params - Same as generateContent params
 * @param {Object} params.categoryId
 * @param {string} params.platform
 * @param {Object} params.userProfile
 * @param {string} params.customContext
 * @param {string} params.variationRequest
 * @returns {Promise<{data: Object|null, error: Object|null}>}
 */
export async function generateContentWithGuard(params) {
  try {
    // 1. Check subscription
    const { subscription, error: subError } = await getSubscription()

    if (!subscription) {
      const isLoggedOut = subError?.message === 'Not authenticated'
      return {
        data: null,
        error: {
          code: 'NO_SUBSCRIPTION',
          message: isLoggedOut 
            ? 'Please create an account to start generating content.' 
            : 'No active subscription found. Please check your account settings.',
        },
      }
    }

    // 2. Check generation limit
    const { allowed, reason } = checkFeatureAccess(subscription, 'generate_content')

    if (!allowed) {
      return {
        data: null,
        error: {
          code: 'LIMIT_REACHED',
          message: reason,
          needsUpgrade: subscription.plan_tier !== 'pro' && subscription.plan_tier !== 'agency',
        },
      }
    }

    // 3. Check calendar access
    if (params.source === 'calendar') {
      const calendarAccess = checkFeatureAccess(subscription, 'calendar')
      if (!calendarAccess.allowed) {
        return {
          data: null,
          error: {
            code: 'FEATURE_LOCKED',
            message: calendarAccess.reason,
            needsUpgrade: true,
          },
        }
      }
    }

    // 4. Check campaign access
    if (params.source === 'campaign') {
      const campaignAccess = checkFeatureAccess(subscription, 'campaign')
      if (!campaignAccess.allowed) {
        return {
          data: null,
          error: {
            code: 'FEATURE_LOCKED',
            message: campaignAccess.reason,
            needsUpgrade: true,
          },
        }
      }
    }

    // 5. Check custom tones
    if (params.userProfile?.brand_voice && !['Relatable', 'Clinical', 'Luxury', 'Trendy'].includes(params.userProfile.brand_voice)) {
      const tonesAccess = checkFeatureAccess(subscription, 'custom_tones')
      if (!tonesAccess.allowed) {
        return {
          data: null,
          error: {
            code: 'FEATURE_LOCKED',
            message: tonesAccess.reason,
            needsUpgrade: true,
          },
        }
      }
    }

    // 6. Generate the content
    const result = generateContent(params)

    return { data: result, error: null }
  } catch (err) {
    return {
      data: null,
      error: {
        code: 'GENERATION_ERROR',
        message: err.message || 'An unexpected error occurred during content generation.',
      },
    }
  }
}

/**
 * Check if content generation is available (for UI state)
 */
export async function checkGenerationAvailability() {
  const { subscription, error } = await getSubscription()

  if (error || !subscription) {
    return {
      available: false,
      reason: 'Subscription not found',
      remaining: 0,
    }
  }

  const { allowed, reason } = checkFeatureAccess(subscription, 'generate_content')
  const remaining = Math.max(0, subscription.monthly_generation_limit - subscription.monthly_generations_used)

  return {
    available: allowed,
    reason: allowed ? null : reason,
    remaining,
    planTier: subscription.plan_tier,
    isTrialing: subscription.status === 'trialing',
  }
}