/**
 * Feature Access Middleware
 * Checks subscription tier limits before allowing feature usage.
 * Maps to the admin-logic.md Section 4 pricing table.
 */

import { PLANS } from './stripe.js'

/**
 * Check if a user has access to a specific feature
 *
 * @param {Object} subscription - User's subscription object from DB
 * @param {string} featureName - Feature to check
 * @returns {{ allowed: boolean, reason: string|null }}
 */
export function checkFeatureAccess(subscription, featureName) {
  if (!subscription) {
    return { allowed: false, reason: 'No subscription found' }
  }

  const plan = PLANS[subscription.plan_tier]
  if (!plan) {
    return { allowed: false, reason: 'Unknown plan tier' }
  }

  // Check subscription status
  if (subscription.status === 'canceled' || subscription.status === 'incomplete') {
    return { allowed: false, reason: 'Subscription is not active' }
  }

  if (subscription.status === 'past_due') {
    return { allowed: false, reason: 'Payment required. Please update your billing info.' }
  }

  if (subscription.status === 'trialing') {
    // During trial, all features are available
    return { allowed: true, reason: null }
  }

  const limits = plan.limits

  switch (featureName) {
    case 'generate_content': {
      if (subscription.monthly_generations_used >= limits.generationsPerMonth) {
        return {
          allowed: false,
          reason: `You've used all ${limits.generationsPerMonth} generations for this month. Upgrade to continue.`,
        }
      }
      return { allowed: true, reason: null }
    }

    case 'calendar':
      if (!limits.calendarAccess) {
        return { allowed: false, reason: `Calendar access requires the ${plan.name} plan or higher.` }
      }
      return { allowed: true, reason: null }

    case 'campaign':
      if (!limits.campaignAccess) {
        return { allowed: false, reason: `Campaign generator requires the ${plan.name} plan or higher.` }
      }
      return { allowed: true, reason: null }

    case 'custom_tones':
      if (!limits.customTones) {
        return { allowed: false, reason: 'Custom tones are not available on your current plan.' }
      }
      return { allowed: true, reason: null }

    case 'multi_location': {
      // Check against the actual locations table count
      // The caller should pass locationCount in the subscription object,
      // or we default to checking the profile's number_of_locations
      const locationCount = subscription.location_count || parseInt(subscription.number_of_locations || '1')
      if (locationCount > limits.locations) {
        return {
          allowed: false,
          reason: `Your plan supports up to ${limits.locations} location${limits.locations !== 1 ? 's' : ''}. You currently have ${locationCount}. Upgrade to Agency to manage more.`,
        }
      }
      return { allowed: true, reason: null }
    }

    default:
      return { allowed: true, reason: null }
  }
}

/**
 * Get plan details including limits for display
 */
export function getPlanLimits(planTier) {
  const plan = PLANS[planTier]
  if (!plan) return null
  return plan.limits
}

/**
 * Check if user needs to upgrade for a feature
 * Returns upgrade info if not allowed
 */
export function getUpgradeInfo(subscription, featureName) {
  const { allowed, reason } = checkFeatureAccess(subscription, featureName)
  if (allowed) return null

  // Determine which plan they need
  const currentTier = subscription?.plan_tier || 'free'
  const tierOrder = ['free', 'starter', 'pro', 'agency']
  const currentIndex = tierOrder.indexOf(currentTier)

  const featureTierMap = {
    calendar: 'pro',
    campaign: 'pro',
    custom_tones: 'pro',
    multi_location: 'agency',
  }

  const requiredTier = featureTierMap[featureName] || 'pro'
  const requiredIndex = tierOrder.indexOf(requiredTier)

  if (requiredIndex <= currentIndex) {
    return { upgradeTo: null, reason }
  }

  return {
    upgradeTo: requiredTier,
    reason,
    currentPlan: currentTier,
    requiredPlan: requiredTier,
  }
}