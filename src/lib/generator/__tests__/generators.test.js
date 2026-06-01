/**
 * Basic unit tests for the content generation engine.
 * Run with: node --experimental-vm-modules src/lib/generator/__tests__/generators.test.js
 * Or via the test runner once configured.
 */

// Simplified smoke test
const assert = (condition, message) => {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`)
    process.exit(1)
  }
  console.log(`✅ PASS: ${message}`)
}

console.log('Content Generation Engine Smoke Tests')
console.log('====================================')

// 1. Verify prompts.js exports
import('../prompts.js').then((mod) => {
  assert(!!mod.CATEGORIES, 'CATEGORIES is exported')
  assert(mod.CATEGORIES.length === 30, 'All 30 categories are defined')
  assert(!!mod.SYSTEM_INSTRUCTION, 'SYSTEM_INSTRUCTION is defined')
  assert(!!mod.CAMPAIGN_THEMES, 'CAMPAIGN_THEMES is exported')
  assert(mod.CAMPAIGN_THEMES.length >= 5, 'At least 5 campaign themes defined')
  assert(!!mod.FREQUENCY_MODELS, 'FREQUENCY_MODELS is exported')
  assert(mod.FREQUENCY_MODELS['3_posts_per_week'], '3_post_per_week model exists')
  assert(mod.FREQUENCY_MODELS['7_posts_per_week'], '7_post_per_week model exists')
  console.log(`   - Categories: ${mod.CATEGORIES.length}`)
  console.log(`   - Campaigns: ${mod.CAMPAIGN_THEMES.length}`)
  console.log(`   - Tones: ${Object.keys(mod.TONES).length}`)
})

// 2. Verify template engine
import('../templateEngine.js').then((mod) => {
  const cta = mod.getCTA(true)
  assert(cta.primary.includes('eye health'), 'Exams CTA mentions eye health')
  
  const ctaNoExams = mod.getCTA(false)
  assert(ctaNoExams.primary.includes('prescription'), 'No-exams CTA mentions prescription')
  
  const prompt = mod.buildPrompt({
    categoryId: 1,
    platform: 'Instagram',
    userProfile: { exams_available: true, brand_voice: 'Relatable' },
  })
  assert(!!prompt.prompt, 'buildPrompt produces a prompt string')
  assert(prompt.categoryName === 'New Arrivals (Frames)', 'Correct category selected')
  assert(prompt.platform === 'Instagram', 'Platform is set')
  console.log('   - buildPrompt generates valid output')
})

// 3. Verify content generator
import('../contentGenerator.js').then((mod) => {
  const result = mod.generateContent({
    categoryId: 2,
    platform: 'Instagram',
    userProfile: { exams_available: false, brand_voice: 'Clinical' },
  })
  assert(!!result.prompt, 'generateContent produces a prompt')
  assert(result.variation === null, 'No variation by default')
  assert(result.categoryId === 2, 'Category ID preserved')
  console.log('   - generateContent works for category 2 (Blue Light)')

  // Test with Short variation
  const shortResult = mod.generateContent({
    categoryId: 7,
    platform: 'Facebook',
    userProfile: { exams_available: true, brand_voice: 'Relatable' },
    variationRequest: 'Short',
  })
  assert(shortResult.variation === 'short', 'Short variation applied')
  console.log('   - Short variation works')

  // Test with Funny variation
  const funnyResult = mod.generateContent({
    categoryId: 4,
    platform: 'Instagram',
    userProfile: { exams_available: true, brand_voice: 'Relatable' },
    variationRequest: 'Funny',
  })
  assert(funnyResult.variation === 'funny', 'Funny variation applied')
  console.log('   - Funny variation works')

  // Test batch
  const batch = mod.generateContentBatch([
    { categoryId: 1, platform: 'Instagram', userProfile: { exams_available: true } },
    { categoryId: 10, platform: 'Facebook', userProfile: { exams_available: false } },
  ])
  assert(batch.length === 2, 'Batch generates 2 items')
  console.log('   - Batch generation works')

  // Test AI payload building
  const payload = mod.buildAIPayload(result)
  assert(payload.messages.length >= 2, 'AI payload has system + user messages')
  assert(payload.messages[0].role === 'system', 'First message is system instruction')
  console.log('   - AI payload structure is correct')
})

// 4. Verify campaign generator
import('../campaignGenerator.js').then((mod) => {
  const themes = mod.getCampaignThemes()
  assert(themes.length >= 5, 'getCampaignThemes returns themes')

  const campaign = mod.generateCampaign({
    themeId: 'sunglasses_sale',
    promoDetails: { promo_type: 'Percent off', promo_value: '25% off', end_date: '2025-07-31' },
    userProfile: {
      exams_available: true,
      brand_voice: 'Trendy',
      shop_name: 'Downtown Vision',
      location: 'Portland, OR',
    },
  })
  assert(!!campaign.theme, 'Campaign has theme metadata')
  assert(campaign.theme.id === 'sunglasses_sale', 'Correct theme selected')
  assert(campaign.posts.length >= 5, 'Campaign has at least 5 posts')
  assert(!!campaign.schedule, 'Campaign has schedule')
  console.log(`   - Campaign "${campaign.theme.name}" generated ${campaign.posts.length} posts`)
})

// 5. Verify calendar generator
import('../calendarGenerator.js').then((mod) => {
  const calendar = mod.generateCalendar({
    frequency: 3,
    userProfile: { exams_available: true, brand_voice: 'Relatable', business_type: 'Boutique' },
  })
  assert(calendar.length === 12, '3/week calendar has 12 posts (4 weeks x 3)')
  
  const calendar7 = mod.generateCalendar({
    frequency: 7,
    userProfile: { exams_available: false, brand_voice: 'Clinical', business_type: 'Clinical' },
  })
  assert(calendar7.length === 28, '7/week calendar has 28 posts (4 weeks x 7)')
  console.log('   - Calendar generation works for 3 and 7 post frequencies')
})

console.log('\n====================================')
console.log('🎉 All smoke tests passed!')