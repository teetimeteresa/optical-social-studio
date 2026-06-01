/**
 * CalendarGenerator
 * Generates a 30-day content calendar based on distribution strategy,
 * user profile, frequency, and seasonal logic.
 */

import {
  DISTRIBUTION_STRATEGY,
  FREQUENCY_MODELS,
  CATEGORIES,
} from './prompts.js'

/**
 * Generate a 30-day content calendar
 *
 * @param {Object} params
 * @param {number} params.frequency - Posts per week (3 or 7)
 * @param {Object} params.userProfile - Shop profile
 * @param {boolean} params.userProfile.exams_available - Whether the shop offers exams
 * @param {string} params.userProfile.brand_voice - Brand voice preference
 * @param {string} params.userProfile.business_type - Business type
 * @param {string} [params.season] - Current season/month
 * @returns {Array<Object>} Array of scheduled content slots
 */
export function generateCalendar(params) {
  const {
    frequency = 3,
    userProfile = {},
    season = getCurrentSeason(),
  } = params

  const { exams_available = true, brand_voice = 'Relatable', business_type = 'Boutique' } = userProfile

  // Step 1: Select frequency model
  const freqKey = `${frequency}_posts_per_week`
  const freqModel = FREQUENCY_MODELS[freqKey]
  if (!freqModel) {
    throw new Error(`Invalid frequency: ${frequency}. Must be 3 or 7.`)
  }

  // Step 2: Build the 4-week calendar
  const calendar = []
  const usedCategories = []
  const lastGroupUsed = {}

  for (let week = 0; week < 4; week++) {
    for (let dayIndex = 0; dayIndex < freqModel.days.length; dayIndex++) {
      const dayOfWeek = freqModel.days[dayIndex]
      const groupKey = freqModel.sequence[dayIndex % freqModel.sequence.length]

      // Step 3: Select a category from the group pool
      const categoryId = selectCategoryForSlot({
        groupKey,
        usedCategories,
        lastGroupUsed,
        exams_available,
        season,
        business_type,
        week,
      })

      if (categoryId === null) continue

      // Step 4: Determine tone for this slot
      const tone = selectToneForSlot({
        groupKey,
        brand_voice,
        categoryId,
      })

      // Step 5: Create the calendar entry
      const category = CATEGORIES.find((c) => c.id === categoryId)
      const date = calculateDate(week, dayIndex)

      const entry = {
        date: date.toISOString().split('T')[0],
        dayOfWeek,
        week: week + 1,
        categoryId,
        categoryName: category?.name || 'Unknown',
        group: groupKey,
        tone,
        platform: suggestPlatform(groupKey, categoryId),
        // Will be filled by content generation
        prompt: null,
        generated: false,
      }

      calendar.push(entry)
      usedCategories.push(categoryId)
    }
  }

  // Step 6: Apply logic overrides
  applyCalendarOverrides(calendar, { exams_available, season })

  return calendar
}

/**
 * Select a category for a given slot following distribution and rules
 */
function selectCategoryForSlot({
  groupKey,
  usedCategories,
  lastGroupUsed,
  exams_available,
  season,
  business_type,
  week,
}) {
  const group = DISTRIBUTION_STRATEGY[groupKey]
  if (!group) return null

  let pool = [...group.categories]

  // Apply exams override
  if (!exams_available) {
    // Every 10 days, prioritize category 3 (Outside Rx)
    if (usedCategories.filter((c) => c === 3).length < Math.floor(usedCategories.length / 10) + 1) {
      pool.unshift(3)
    }
    // Remove categories that imply on-site exams
    pool = pool.filter((c) => ![4, 14, 28].includes(c))
  }

  // Apply seasonal override
  if (season === 'Q4') {
    // Inject insurance category (17) weekly
    if (week > 0 && usedCategories.filter((c) => c === 17).length < week) {
      pool.unshift(17)
    }
  }

  if (['August', 'September'].includes(season)) {
    // Prioritize back-to-school (category 4)
    pool.unshift(4)
  }

  // Business type overrides
  if (business_type === 'Boutique') {
    pool = pool.filter((c) => ![17].includes(c)) // Avoid insurance/FSA for luxury
  }

  // Avoid consecutive same-group posts
  const lastUsed = lastGroupUsed[groupKey]
  let available = pool.filter((c) => {
    if (lastUsed && c === lastUsed) return false
    // Avoid repeating same category within 7 days
    const recentCount = usedCategories.filter((uc) => uc === c).length
    return recentCount < 2
  })

  if (available.length === 0) {
    available = pool
  }

  // Weighted random selection
  const selected = available[Math.floor(Math.random() * available.length)]
  lastGroupUsed[groupKey] = selected
  return selected
}

/**
 * Select tone for a slot
 */
function selectToneForSlot({ groupKey, brand_voice, categoryId }) {
  const group = DISTRIBUTION_STRATEGY[groupKey]
  if (!group) return brand_voice

  // Categories with fixed tones
  const fixedToneCategories = {
    3: 'Friendly & Welcoming',
    7: 'Relatable & Witty',
    8: 'Friendly & Grateful',
    9: 'Professional & Clinical',
    11: 'Bold & Trendy',
    14: 'Friendly & Welcoming',
    15: 'Luxury & Minimalist',
    16: 'Relatable & Witty',
    17: 'Friendly & Local',
    18: 'Professional & Clinical',
    19: 'Friendly & Welcoming',
    21: 'Bold & Trendy',
    22: 'Friendly & Local',
    25: 'Professional & Clinical',
    26: 'Friendly & Welcoming',
    27: 'Bold & Trendy',
    28: 'Professional & Clinical',
    30: 'Professional & Clinical',
  }

  if (fixedToneCategories[categoryId]) {
    return fixedToneCategories[categoryId]
  }

  // For flexible tones, prefer the brand's voice if available
  const brandToneMap = {
    Luxury: 'Luxury & Minimalist',
    Clinical: 'Professional & Clinical',
    Relatable: 'Relatable & Witty',
    Trendy: 'Bold & Trendy',
  }

  if (brandToneMap[brand_voice] && group.tones.includes(brandToneMap[brand_voice])) {
    return brandToneMap[brand_voice]
  }

  // Fallback to random from group tones
  return group.tones[Math.floor(Math.random() * group.tones.length)]
}

/**
 * Suggest a platform based on group and category
 */
function suggestPlatform(groupKey, categoryId) {
  if (categoryId === 29) return 'TikTok'
  if (categoryId === 30) return 'Facebook'
  if (groupKey === 'education_tech') return 'Facebook'
  if (groupKey === 'engagement_fun') return 'Instagram'
  return 'Instagram'
}

/**
 * Calculate a date for a given week/day offset
 */
function calculateDate(week, dayIndex) {
  const date = new Date()
  date.setDate(date.getDate() + (week * 7) + dayIndex)
  return date
}

/**
 * Get current season/month for logic
 */
function getCurrentSeason() {
  const now = new Date()
  const month = now.getMonth() // 0-11
  if (month >= 9 && month <= 11) return 'Q4' // Oct-Dec
  if (month === 7 || month === 8) return ['August', 'September'][month - 7]
  return 'regular'
}

/**
 * Apply logic overrides to the final calendar
 */
function applyCalendarOverrides(calendar, { exams_available, season }) {
  // Ensure at least one funny post per week
  for (let week = 1; week <= 4; week++) {
    const weekEntries = calendar.filter((e) => e.week === week)
    const hasFunny = weekEntries.some((e) => e.categoryId === 7)
    if (!hasFunny) {
      // Replace the last entry of the week with a funny post
      const lastEntry = weekEntries[weekEntries.length - 1]
      if (lastEntry) {
        lastEntry.categoryId = 7
        lastEntry.categoryName = 'Optical Humor'
        lastEntry.group = 'engagement_fun'
        lastEntry.tone = 'Relatable & Witty'
        lastEntry.platform = 'Instagram'
      }
    }
  }

  // Ensure spacing: no two educational posts back-to-back
  for (let i = 1; i < calendar.length; i++) {
    const prev = calendar[i - 1].group
    const curr = calendar[i].group
    if (prev === 'education_tech' && curr === 'education_tech') {
      // Swap with next day's category
      const next = calendar[i + 1]
      if (next) {
        const temp = calendar[i].categoryId
        calendar[i].categoryId = next.categoryId
        calendar[i].categoryName = next.categoryName
        calendar[i].group = next.group
        next.categoryId = temp
        next.categoryName = CATEGORIES.find((c) => c.id === temp)?.name || 'Unknown'
        next.group = DISTRIBUTION_STRATEGY.education_tech
          ? 'education_tech'
          : 'product_style'
      }
    }
  }

  return calendar
}

export default {
  generateCalendar,
}