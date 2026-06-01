/**
 * Subscriptions API
 * Stripe subscription tracking and usage limits
 */

import { supabase } from '../supabase'

const PLAN_LIMITS = {
  free: { generations: 10, storage_mb: 50 },
  starter: { generations: 50, storage_mb: 100 },
  pro: { generations: 200, storage_mb: 500 },
  agency: { generations: 1000, storage_mb: 2000 },
}

/**
 * Get the current user's subscription details
 */
export async function getSubscription() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { subscription: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single()

  return { subscription: data, error }
}

/**
 * Create initial subscription record for new users (free trial)
 */
export async function createFreeSubscription() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { subscription: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: user.id,
      plan_tier: 'free',
      plan_name: 'Free Trial',
      status: 'trialing',
      monthly_generation_limit: PLAN_LIMITS.free.generations,
      trial_start: new Date().toISOString(),
      trial_end: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days
    })
    .select()
    .single()

  return { subscription: data, error }
}

/**
 * Check if user can generate more content
 */
export async function canGenerate() {
  const { subscription, error } = await getSubscription()
  if (error || !subscription) return { allowed: false, remaining: 0, reason: 'no_subscription' }

  const remaining = subscription.monthly_generation_limit - subscription.monthly_generations_used

  if (remaining <= 0) {
    return { allowed: false, remaining: 0, reason: 'limit_reached' }
  }

  if (subscription.status === 'past_due' || subscription.status === 'canceled') {
    return { allowed: false, remaining, reason: 'payment_required' }
  }

  return { allowed: true, remaining, reason: null }
}

/**
 * Get remaining generations for the current period
 */
export async function getRemainingGenerations() {
  const { subscription } = await getSubscription()
  if (!subscription) return 0
  return Math.max(0, subscription.monthly_generation_limit - subscription.monthly_generations_used)
}

/**
 * Get plan details
 */
export function getPlanDetails(tier = 'free') {
  const limits = PLAN_LIMITS[tier] || PLAN_LIMITS.free
  const prices = {
    free: { monthly: 0, name: 'Free Trial' },
    starter: { monthly: 19, name: 'Starter' },
    pro: { monthly: 39, name: 'Pro' },
    agency: { monthly: 79, name: 'Agency' },
  }

  return {
    ...prices[tier],
    ...limits,
    tier,
  }
}