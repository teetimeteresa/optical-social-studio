/**
 * CampaignGenerator
 * Generates multi-platform marketing campaigns based on themes.
 * Each campaign is a set of 5-10 posts with a specific narrative arc.
 */

import { CAMPAIGN_THEMES, PLATFORM_SPECS, CATEGORIES, SYSTEM_INSTRUCTION } from './prompts.js'
import { buildCampaignPrompt } from './templateEngine.js'

/**
 * Generate a full campaign
 *
 * @param {Object} params
 * @param {string} params.themeId - Campaign theme ID
 * @param {Object} params.promoDetails - Promotion details
 * @param {string} params.promoDetails.promo_type - Type of promotion (e.g., "Percent off")
 * @param {string} params.promoDetails.promo_value - Value (e.g., "20%")
 * @param {string} [params.promoDetails.start_date] - Start date
 * @param {string} [params.promoDetails.end_date] - End date
 * @param {string} [params.promoDetails.target_audience] - Target audience
 * @param {Object} params.userProfile - Shop profile
 * @param {boolean} params.userProfile.exams_available
 * @param {string} params.userProfile.brand_voice
 * @param {string} params.userProfile.shop_name
 * @param {string} params.userProfile.location
 * @param {string} [params.customContext] - Optional custom context
 * @returns {Object} Full campaign with generated content prompts
 */
export function generateCampaign(params) {
  const {
    themeId,
    promoDetails = {},
    userProfile = {},
    customContext = '',
  } = params

  const { exams_available = true, brand_voice = 'Relatable', shop_name = '', location = '' } = userProfile

  // Find the campaign theme
  const theme = CAMPAIGN_THEMES.find((t) => t.id === themeId)
  if (!theme) {
    const availableThemes = CAMPAIGN_THEMES.map((t) => t.id).join(', ')
    throw new Error(`Invalid themeId: ${themeId}. Available themes: ${availableThemes}`)
  }

  // Map brand voice to tone
  const toneMap = {
    Luxury: 'Luxury & Minimalist',
    Clinical: 'Professional & Clinical',
    Relatable: 'Relatable & Witty',
    Trendy: 'Bold & Trendy',
  }
  const tone = toneMap[brand_voice] || 'Relatable & Witty'

  // Build the campaign content
  const posts = theme.post_sequence.map((step) => {
    const platformKey = step.platform
    const platformSpec = PLATFORM_SPECS[platformKey]
    const category = CATEGORIES.find((c) => c.id === step.category)
    const platformName = getPlatformDisplayName(platformKey)

    const promptResult = buildCampaignPrompt({
      categoryId: step.category,
      platform: platformName,
      tone,
      examsAvailable: exams_available,
      customContext: customContext || category?.name,
      promoDetails,
    })

    return {
      step: step.step,
      type: step.type,
      categoryId: step.category,
      categoryName: category?.name || 'Unknown',
      goal: category?.goal || '',
      platform: platformKey,
      platformName,
      platformSpecs: platformSpec || {},
      prompt: promptResult.prompt,
      tone,
      // Specific content generation config
      maxLength: platformSpec?.max_length || null,
      format: platformSpec?.format || 'post',
      includeHashtags: platformSpec?.hashtags || 0,
      config: {
        include_qr: platformSpec?.include_qr_placeholder || false,
        max_duration: platformSpec?.max_duration || null,
      },
    }
  })

  // Build campaign metadata
  return {
    theme: {
      id: theme.id,
      name: theme.name,
      goal: theme.goal,
      totalPosts: posts.length,
    },
    schedule: buildCampaignSchedule(posts.length),
    posts,
    settings: {
      examsAvailable: exams_available,
      brandVoice: brand_voice,
      tone,
      shopName: shop_name,
      location,
    },
    promoDetails: Object.keys(promoDetails).length > 0 ? promoDetails : null,
  }
}

/**
 * Generate all available campaign themes with metadata
 * @returns {Array<Object>}
 */
export function getCampaignThemes() {
  return CAMPAIGN_THEMES.map((theme) => ({
    id: theme.id,
    name: theme.name,
    goal: theme.goal,
    postCount: theme.post_sequence.length,
    categories: theme.categories,
  }))
}

/**
 * Build a recommended posting schedule for the campaign
 */
function buildCampaignSchedule(postCount) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const schedule = []

  // Distribute posts across 7-14 days
  const totalDays = Math.min(Math.max(postCount + 2, 7), 14)
  const gap = Math.floor(totalDays / postCount)

  for (let i = 0; i < postCount; i++) {
    const dayIndex = Math.min(i * gap, days.length - 1)
    schedule.push({
      post: i + 1,
      suggestedDay: days[dayIndex],
      suggestedDate: calculateCampaignDate(i * gap),
    })
  }

  return {
    totalDuration: `${totalDays} days`,
    schedule,
  }
}

function calculateCampaignDate(daysFromNow) {
  const date = new Date()
  date.setDate(date.getDate() + daysFromNow)
  return date.toISOString().split('T')[0]
}

function getPlatformDisplayName(platformKey) {
  const map = {
    ig_fb_post: 'Instagram',
    ig_video: 'Instagram',
    ig_reel: 'Instagram',
    ig_story: 'Instagram',
    fb_post: 'Facebook',
    email: 'Email',
    in_store_sign: 'In-Store Signage',
  }
  return map[platformKey] || platformKey
}

export default {
  generateCampaign,
  getCampaignThemes,
}