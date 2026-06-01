/**
 * Template Engine
 * Handles placeholders injection, CTA logic, and tone mapping.
 */

import { CATEGORIES, BRAND_VOICE_TONE_MAP, PLATFORM_SPECS } from './prompts.js'

/**
 * Get the CTA string based on exams_available flag
 */
export function getCTA(examsAvailable) {
  if (examsAvailable) {
    return {
      primary: 'Book your comprehensive eye health check today.',
      keywords: ['Prescription update', 'Health screening', 'Optometrist'],
    }
  }
  return {
    primary: 'Bring your current prescription in and let us style your next look.',
    keywords: ['Expert styling', 'Outside prescriptions welcome', 'Precision fitting'],
    avoid: ['Eye exam', 'Medical checkup'],
  }
}

/**
 * Get the tone name based on brand_voice
 */
export function resolveTone(brandVoice) {
  return BRAND_VOICE_TONE_MAP[brandVoice] || 'Relatable & Witty'
}

/**
 * Inject CTA into a category template based on exams_available
 * Some categories have special CTA handling (IDs: 4, 14, 23, 28)
 */
export function injectCTA(template, categoryId, examsAvailable) {
  const cta = getCTA(examsAvailable)
  let result = template

  // Special category CTA overrides
  if (categoryId === 14) {
    // Contact Lens Tips
    if (examsAvailable) {
      result = result.replace('[If Exams: \'Book a contact lens fitting\' / If No Exams: \'Bring your current CL Rx to us\']', 'Book a contact lens fitting')
    } else {
      result = result.replace('[If Exams: \'Book a contact lens fitting\' / If No Exams: \'Bring your current CL Rx to us\']', 'Bring your current CL Rx to us')
    }
  }

  if (categoryId === 23) {
    result = result.replace('[CTA]', cta.primary)
  }

  if (categoryId === 28) {
    // Eye Health: Serious Awareness
    if (examsAvailable) {
      result = result.replace('[If Exams: \'Book your annual health check\' / If No Exams: \'Don\'t skip your annual exam – visit your OD and bring your Rx to us\']', 'Book your annual health check')
    } else {
      result = result.replace('[If Exams: \'Book your annual health check\' / If No Exams: \'Don\'t skip your annual exam – visit your OD and bring your Rx to us\']', 'Don\'t skip your annual exam – visit your OD and bring your Rx to us')
    }
  }

  // General [CTA] replacement (for categories 1, 4, etc.)
  if (result.includes('[CTA]')) {
    result = result.replace('[CTA]', cta.primary)
  }

  return result
}

/**
 * Resolve the tone for a category template
 */
export function injectTone(template, brandVoice) {
  const tone = resolveTone(brandVoice)
  return template.replace(/\[TONE\]/g, tone)
}

/**
 * Inject custom_context placeholders
 */
export function injectCustomContext(template, customContext = '') {
  let result = template

  if (customContext) {
    // Replace [BRAND/COLLECTION], [TOPIC], [LENS TYPE], etc. with custom context
    result = result.replace(/\[BRAND\/COLLECTION\]/g, customContext)
    result = result.replace(/\[TOPIC\]/g, customContext)
    result = result.replace(/\[LENS TYPE\]/g, customContext)
    result = result.replace(/\[SPECIFIC DETAIL.*?\]/g, customContext)
    result = result.replace(/\[SPORT\]/g, customContext)
    result = result.replace(/\[SEASON\]/g, customContext)
    result = result.replace(/\[REVIEW TEXT\]/g, customContext)
    result = result.replace(/\[COLORS\]/g, customContext)
    result = result.replace(/\[NUMBER\]/g, customContext)
    result = result.replace(/\[NEIGHBORHOOD\]/g, customContext)
    result = result.replace(/\[SQUARE\/ROUND\/HEART\]/g, customContext)
    result = result.replace(/\[POLARIZED\/TINTED\]/g, customContext)
    result = result.replace(/\[RECYCLED OCEAN PLASTIC \/ BIO-ACETATE \/ RECLAIMED WOOD\]/g, customContext)
    result = result.replace(/\[WARM AMBERS AND TORTOISE FOR FALL \/ TRANSLUCENT PASTELS FOR SPRING\]/g, customContext)
  } else {
    // Replace remaining placeholders with defaults
    result = result.replace(/\[BRAND\/COLLECTION\]/g, 'our latest collection')
    result = result.replace(/\[TOPIC\]/g, 'eyewear')
    result = result.replace(/\[LENS TYPE\]/g, 'premium lenses')
    result = result.replace(/\[SPORT\]/g, 'your sport')
    result = result.replace(/\[SEASON\]/g, 'this season')
    result = result.replace(/\[COLORS\]/g, 'new colors')
    result = result.replace(/\[NUMBER\]/g, 'many')
    result = result.replace(/\[NEIGHBORHOOD\]/g, 'your neighborhood')
  }

  return result
}

/**
 * Apply platform constraints to a prompt
 * Adds word count limits and format instructions
 */
export function applyPlatformConstraints(template, platform) {
  const spec = PLATFORM_SPECS[platform]
  if (!spec) return template

  let result = template

  if (spec.max_length) {
    result += `\n- Format: Keep the final output under ${spec.max_length} characters.`
  }

  if (spec.hashtags) {
    result += `\n- Include ${spec.hashtags} relevant hashtags at the end.`
  }

  if (spec.format === 'script') {
    result += `\n- Format as a video script with [VISUAL CUES] and timing notes.`
  }

  return result
}

/**
 * Build a complete prompt from a category
 */
export function buildPrompt({
  categoryId,
  platform = 'Instagram',
  userProfile = {},
  customContext = '',
}) {
  const category = CATEGORIES.find((c) => c.id === categoryId)
  if (!category) {
    throw new Error(`Category ${categoryId} not found`)
  }

  const { exams_available = true, brand_voice = 'Relatable' } = userProfile

  let prompt = category.template

  // Step 1: Inject tone
  prompt = injectTone(prompt, brand_voice)

  // Step 2: Inject CTA based on exams_available
  prompt = injectCTA(prompt, categoryId, exams_available)

  // Step 3: Inject custom context
  prompt = injectCustomContext(prompt, customContext)

  // Step 4: Apply platform constraints
  prompt = applyPlatformConstraints(prompt, platform)

  return {
    categoryId,
    categoryName: category.name,
    goal: category.goal,
    systemInstruction: `You are a seasoned optical marketing expert and independent boutique consultant. ${getCTA(exams_available).keywords.join(', ')}. NO CLICHES: Avoid 'See the world clearly,' 'Elevate your look,' 'Vision is our mission.'`,
    prompt,
    platform,
    tone: resolveTone(brand_voice),
  }
}

/**
 * Build a complete prompt for the campaign generator (batch mode)
 */
export function buildCampaignPrompt({
  categoryId,
  platform,
  tone,
  examsAvailable,
  customContext = '',
  promoDetails = {},
}) {
  const category = CATEGORIES.find((c) => c.id === categoryId)
  if (!category) {
    throw new Error(`Category ${categoryId} not found`)
  }

  let prompt = category.template

  // Inject tone
  prompt = prompt.replace(/\[TONE\]/g, tone)

  // Inject CTA
  prompt = injectCTA(prompt, categoryId, examsAvailable)

  // Inject custom context
  prompt = injectCustomContext(prompt, customContext)

  // Inject promo details if provided
  if (promoDetails.promo_type) {
    prompt = prompt.replace('[promo_type]', promoDetails.promo_type)
  }
  if (promoDetails.promo_value) {
    prompt = prompt.replace('[promo_value]', promoDetails.promo_value)
  }
  if (promoDetails.end_date) {
    prompt = prompt.replace('[end_date]', promoDetails.end_date)
  }

  // Apply platform constraints
  prompt = applyPlatformConstraints(prompt, platform)

  return {
    categoryId,
    categoryName: category.name,
    goal: category.goal,
    prompt,
    platform,
    tone,
  }
}