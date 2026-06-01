/**
 * Analytics & Funnel Tracking
 *
 * Tracks key conversion funnel events for growth analytics.
 * Events are stored in the `analytics_events` table via Supabase.
 *
 * Funnel: Signup → Onboarding → First Content → Pricing → Checkout → Paid
 */

import { supabase } from './supabase.js'

/**
 * Track an analytics event
 * @param {string} eventName - Event identifier
 * @param {Object} [properties={}] - Additional event properties
 * @param {string} [category='engagement'] - Event category
 */
export async function trackEvent(eventName, properties = {}, category = 'engagement') {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    
    const event = {
      event_name: eventName,
      event_category: category,
      user_id: user?.id || null,
      anonymous_id: getAnonymousId(),
      session_id: getSessionId(),
      properties,
      page_url: window.location.href,
      referrer: document.referrer || null,
      user_agent: navigator.userAgent,
    }

    // Fire and forget — analytics should never block the UI
    const { error } = await supabase
      .from('analytics_events')
      .insert(event)

    if (error) {
      // Silent fail — analytics errors are non-critical
      console.debug('Analytics track error:', error.message)
    }
  } catch (err) {
    console.debug('Analytics track error:', err.message)
  }
}

/**
 * Track funnel-specific events with auto-categorization
 */
export const analytics = {
  // === Funnel: Signup & Onboarding ===
  signupCompleted(source = 'landing_page') {
    trackEvent('signup_completed', { source }, 'funnel')
  },

  onboardingStarted() {
    trackEvent('onboarding_started', {}, 'funnel')
  },

  onboardingCompleted(profileData = {}) {
    trackEvent('onboarding_completed', {
      shop_type: profileData.shopType,
      exams_available: profileData.hasExams,
      brand_voice: profileData.brandVoice,
    }, 'funnel')
  },

  // === Funnel: Content Generation ===
  firstContentGenerated(props = {}) {
    trackEvent('first_content_generated', {
      category_id: props.categoryId,
      platform: props.platform,
      tone: props.tone,
    }, 'funnel')
  },

  contentGenerated(props = {}) {
    trackEvent('content_generated', {
      category_id: props.categoryId,
      platform: props.platform,
      variation: props.variation || 'none',
      tone: props.tone,
    }, 'content')
  },

  contentSaved(props = {}) {
    trackEvent('content_saved', {
      category_id: props.categoryId,
      platform: props.platform,
    }, 'content')
  },

  // === Funnel: Calendar & Campaigns ===
  calendarViewed() {
    trackEvent('calendar_viewed', {}, 'engagement')
  },

  campaignCreated(props = {}) {
    trackEvent('campaign_created', {
      theme_id: props.themeId,
      post_count: props.postCount,
    }, 'engagement')
  },

  // === Funnel: Pricing & Checkout ===
  pricingPageViewed() {
    trackEvent('pricing_page_viewed', {}, 'navigation')
  },

  checkoutInitiated(props = {}) {
    trackEvent('checkout_initiated', {
      plan: props.planId,
      price: props.price,
    }, 'billing')
  },

  checkoutCompleted(props = {}) {
    trackEvent('checkout_completed', {
      plan: props.planId,
      amount: props.amount,
    }, 'billing')
  },

  checkoutCanceled() {
    trackEvent('checkout_canceled', {}, 'billing')
  },

  // === Engagement ===
  pageViewed(pageName) {
    trackEvent('page_viewed', { page: pageName }, 'navigation')
  },

  featureUsed(featureName) {
    trackEvent('feature_used', { feature: featureName }, 'engagement')
  },
}

/**
 * Track first content generation (special logic to differentiate from subsequent)
 * This needs to check if it's truly the first time
 */
export async function trackContentGeneration(props = {}) {
  try {
    // Check if user has generated before
    const { count } = await supabase
      .from('generated_content')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', (await supabase.auth.getUser()).data?.user?.id)

    if (count === 0) {
      analytics.firstContentGenerated(props)
    } else {
      analytics.contentGenerated(props)
    }
  } catch {
    analytics.contentGenerated(props)
  }
}

// ============================================================
// Helper: Anonymous ID (persisted in localStorage)
// ============================================================
function getAnonymousId() {
  let id = localStorage.getItem('oss_anonymous_id')
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    localStorage.setItem('oss_anonymous_id', id)
  }
  return id
}

// ============================================================
// Helper: Session ID (persisted for current browser session)
// ============================================================
let _sessionId = null
function getSessionId() {
  if (!_sessionId) {
    _sessionId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }
  return _sessionId
}

export default analytics