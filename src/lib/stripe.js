/**
 * Stripe Integration
 * Client-side Stripe initialization, plan definitions, and checkout helpers.
 */

import { loadStripe } from '@stripe/stripe-js'

// Load Stripe async (lazy initialization)
let stripePromise = null

export function getStripe() {
  const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  if (!key) {
    console.warn(
      'Stripe publishable key not found. Set VITE_STRIPE_PUBLISHABLE_KEY in .env. ' +
      'Subscription features will not work until configured.'
    )
    return null
  }
  if (!stripePromise) {
    stripePromise = loadStripe(key)
  }
  return stripePromise
}

/**
 * Plan definitions matching the admin-logic.md pricing table.
 * Stripe Price IDs should be set via environment variables.
 */
export const PLANS = {
  starter: {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 19,
    priceId: import.meta.env.VITE_STRIPE_PRICE_STARTER || '',
    description: 'For solo opticians getting started with social media.',
    features: [
      '10 content generations / month',
      'Single location',
      'Default tone only',
      'Text export',
    ],
    limits: {
      generationsPerMonth: 10,
      locations: 1,
      customTones: false,
      calendarAccess: false,
      campaignAccess: false,
      exportFormats: ['text'],
    },
    popular: false,
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 39,
    priceId: import.meta.env.VITE_STRIPE_PRICE_PRO || '',
    description: 'For shops serious about their social presence.',
    features: [
      'Unlimited content generations',
      'Single location',
      'All 4 brand tones',
      '30-day content calendar',
      'Campaign generator',
      'Text + Image export',
      'Priority support',
    ],
    limits: {
      generationsPerMonth: Infinity,
      locations: 1,
      customTones: true,
      calendarAccess: true,
      campaignAccess: true,
      exportFormats: ['text', 'image'],
    },
    popular: true,
  },
  agency: {
    id: 'agency',
    name: 'Agency',
    monthlyPrice: 79,
    priceId: import.meta.env.VITE_STRIPE_PRICE_AGENCY || '',
    description: 'For multi-location optical groups.',
    features: [
      'Unlimited content generations',
      'Up to 10 locations',
      'Custom tone builder',
      '30-day content calendar',
      'Campaign generator',
      'Full social media export',
      'Dedicated account manager',
      'API access',
    ],
    limits: {
      generationsPerMonth: Infinity,
      locations: 10,
      customTones: true,
      calendarAccess: true,
      campaignAccess: true,
      exportFormats: ['text', 'image', 'full'],
    },
    popular: false,
  },
}

/**
 * Initiate Stripe Checkout session.
 * Calls a Supabase Edge Function (or backend API) to create a Checkout Session.
 * Falls back to direct checkout URL if the function is not deployed.
 *
 * @param {string} planId - 'starter', 'pro', or 'agency'
 * @param {string} userId - The authenticated user's ID
 * @param {string} email - The user's email for prefill
 * @returns {Promise<{url: string|null, error: Error|null}>}
 */
export async function createCheckoutSession(planId, userId, email) {
  const plan = PLANS[planId]
  if (!plan) {
    return { url: null, error: new Error(`Invalid plan: ${planId}`) }
  }

  if (!plan.priceId) {
    return {
      url: null,
      error: new Error(
        `Stripe Price ID not configured for ${plan.name}. ` +
        'Set VITE_STRIPE_PRICE_' + planId.toUpperCase() + ' in .env'
      ),
    }
  }

  try {
    // Try Supabase Edge Function first
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    if (supabaseUrl) {
      const response = await fetch(
        `${supabaseUrl}/functions/v1/create-checkout-session`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            priceId: plan.priceId,
            userId,
            email,
            planId,
            successUrl: `${window.location.origin}/dashboard?checkout=success`,
            cancelUrl: `${window.location.origin}/pricing?checkout=canceled`,
          }),
        }
      )

      if (!response.ok) {
        throw new Error(`Edge Function returned ${response.status}`)
      }

      const { url } = await response.json()
      if (url) {
        window.location.href = url
        return { url, error: null }
      }
    }

    // Fallback: Direct redirect
    const stripe = await getStripe()
    if (!stripe) {
      return { url: null, error: new Error('Stripe not initialized') }
    }

    // For local/testing: direct to Stripe checkout
    const { error } = await stripe.redirectToCheckout({
      lineItems: [{ price: plan.priceId, quantity: 1 }],
      mode: 'subscription',
      successUrl: `${window.location.origin}/dashboard?checkout=success`,
      cancelUrl: `${window.location.origin}/pricing?checkout=canceled`,
      customerEmail: email,
      clientReferenceId: userId,
    })

    if (error) throw error
    return { url: null, error: null }
  } catch (err) {
    console.error('Checkout session error:', err)
    return { url: null, error: err }
  }
}

/**
 * Redirect user to Stripe Customer Portal for managing subscriptions
 */
export async function redirectToCustomerPortal(userId) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  if (!supabaseUrl) {
    window.open('https://dashboard.stripe.com', '_blank')
    return
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/functions/v1/create-portal-session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          userId,
          returnUrl: `${window.location.origin}/dashboard`,
        }),
      }
    )

    const { url } = await response.json()
    if (url) {
      window.location.href = url
    }
  } catch (err) {
    console.error('Portal session error:', err)
    window.open('https://dashboard.stripe.com', '_blank')
  }
}