/**
 * Content prompts data from prompts.json
 * Used by the content generation engine to build AI prompts
 */

export const SYSTEM_INSTRUCTION = `You are a seasoned optical marketing expert and independent boutique consultant. Your voice is that of an 'insider' – someone who knows the smell of a frame warmer and the satisfaction of a perfect temple bend. NO CLICHES: Avoid 'See the world clearly,' 'Elevate your look,' 'Vision is our mission,' or 'Clearly the best.' Use insider language like 'bridge fit,' 'acetate textures,' 'hinge durability,' 'Rx-able,' 'blue-light filtering,' and 'digital eye strain.'`

export const TONES = {
  'Relatable & Witty': `Like an optician sharing a funny moment from the lab. Short, punchy, includes mild self-deprecation or shared struggles.`,
  'Professional & Clinical': `Trustworthy, educational, authoritative. Clear explanations of eye health or lens technology without being dry.`,
  'Luxury & Minimalist': `High-end boutique, editorial. Focus on craftsmanship, heritage, design details, and sculptural forms.`,
  'Bold & Trendy': `Energetic, fashion-forward, confident. Uses modern slang sparingly, focuses on statements and individualism.`,
}

export const BRAND_VOICE_TONE_MAP = {
  Luxury: 'Luxury & Minimalist',
  Clinical: 'Professional & Clinical',
  Relatable: 'Relatable & Witty',
  Trendy: 'Bold & Trendy',
}

/**
 * All 30 content categories with templates
 */
export const CATEGORIES = [
  {
    id: 1,
    name: 'New Arrivals (Frames)',
    goal: 'Create excitement around new stock.',
    template:
      'Write a social media post about our new [BRAND/COLLECTION] arrival. Focus on the [SPECIFIC DETAIL like: hand-polished acetate / titanium hinges / unique color palette]. Mention that these are moving fast. Tone: [TONE]. Include 3 relevant hashtags. Call to Action: [CTA]',
  },
  {
    id: 2,
    name: 'Blue Light & Digital Wellness',
    goal: 'Sell blue-light coatings or specialized lenses.',
    template:
      'Write an educational post about digital eye strain. Explain how [LENS TYPE] helps people who spend 8+ hours on screens. Avoid the \'blue light is evil\' trope; focus on comfort and reduced fatigue. Tone: [TONE]. CTA: Ask them if they\'ve felt the \'3 PM slump\' in their eyes.',
  },
  {
    id: 3,
    name: 'The Outside Prescription',
    goal: 'Encourage people with prescriptions from elsewhere to shop.',
    template:
      'Write a post for customers who have a current prescription but don\'t know where to get the best frames. Emphasize that we LOVE \'outside Rxs\' and specialize in the styling part of the journey. Tone: Friendly & Welcoming. CTA: \'Bring your Rx in and let\'s find your next pair.\'',
  },
  {
    id: 4,
    name: 'Back to School / Kids',
    goal: 'Get parents to bring kids in.',
    template:
      'Write a post for parents about the importance of a \'vision check\' (or new glasses) before school starts. Focus on how 80% of learning is visual. Mention durable frames that can handle the playground. Tone: [TONE]. CTA: [CTA]',
  },
  {
    id: 5,
    name: 'Progressive Lenses',
    goal: 'Explain the benefit of progressives without sounding like a medical manual.',
    template:
      'Write a post about transitioning to progressive lenses. Acknowledge the \'learning curve\' but focus on the freedom of seeing at all distances. Avoid calling them \'bifocals\' or mentioning \'getting old.\' Use the term \'seamless vision.\' Tone: [TONE]. CTA: \'Schedule a lens consultation to see the latest in digital surfacing technology.\'',
  },
  {
    id: 6,
    name: 'Frame Materials: Acetate vs. Metal',
    goal: 'Highlight the craftsmanship and choice.',
    template:
      'Compare hand-polished acetate with lightweight titanium. Talk about the \'feel\' of the frames – the warmth of acetate vs. the technical precision of metal. Mention durability and style versatility. Tone: [TONE]. CTA: \'Come feel the difference in person.\'',
  },
  {
    id: 7,
    name: 'Optical Humor',
    goal: 'Engagement through shared struggle.',
    template:
      'Write a funny, short post about [TOPIC: Fogging glasses with coffee / Losing your glasses while they are on your head / The struggle of lying down while wearing frames]. Keep it light and relatable for long-time wearers. Tone: Relatable & Witty. CTA: Tag a friend who does this.',
  },
  {
    id: 8,
    name: 'Customer Review Spotlight',
    goal: 'Social proof.',
    template:
      'We just got a 5-star review that said: \'[REVIEW TEXT]\'. Write a caption that thanks the customer and emphasizes our commitment to finding the \'perfect fit\' for every face. Tone: Friendly & Grateful. CTA: \'Read more of our stories in our bio link.\'',
  },
  {
    id: 9,
    name: 'Behind the Scenes: The Lab',
    goal: 'Show expertise and the \'handmade\' nature of optical work.',
    template:
      'Describe the process of [TOPIC: Hand-edging a lens / Verifying a prescription on the lensmeter / Adjusting a frame for a custom bridge fit]. Make it sound like a craft. Use terms like \'tolerance,\' \'axis,\' and \'alignment.\' Tone: Professional & Clinical. CTA: \'Precision is our middle name (well, not literally, but you get it).\'',
  },
  {
    id: 10,
    name: 'Sunglasses & UV Protection',
    goal: 'Year-round importance of sunwear.',
    template:
      'Write a post about why sunglasses aren\'t just for summer. Mention UV rays and eye health (preventing cataracts/macular degeneration) but keep it stylish. Mention [POLARIZED/TINTED] options. Tone: [TONE]. CTA: \'Protect your eyes in style. Browse our sun collection.\'',
  },
  {
    id: 11,
    name: 'Sport Eyewear',
    goal: 'Niche market focus.',
    template:
      'Write a post for [SPORT] enthusiasts. Explain how the right lens tint can improve contrast on the [GREEN/ROAD/COURT]. Focus on safety (impact resistance) and performance. Tone: Bold & Trendy. CTA: \'Level up your game with sport-specific optics.\'',
  },
  {
    id: 12,
    name: 'Anti-Reflective (AR) Coatings',
    goal: 'Upsell lens treatments.',
    template:
      'Explain the benefit of high-quality anti-reflective coatings. Focus on night driving (reducing halos) and looking better in photos (no glare on the lenses). Use the term \'distraction-free vision.\' Tone: [TONE]. CTA: \'Ask us about the latest anti-glare technology on your next visit.\'',
  },
  {
    id: 13,
    name: 'Photochromic / Transitions Lenses',
    goal: 'Convenience and protection.',
    template:
      'Write a post about the latest generation of light-intelligent lenses. Focus on how fast they fade back to clear indoors and the convenience of not switching pairs. Mention they now come in [COLORS]. Tone: [TONE]. CTA: \'Experience the magic of light-adaptive lenses.\'',
  },
  {
    id: 14,
    name: 'Contact Lens Tips',
    goal: 'Retain CL business.',
    template:
      'Write a post for people who are \'contact lens curious.\' Address common fears (touching the eye) and mention the latest breathable materials that stay hydrated all day. Tone: Friendly & Welcoming. CTA: [If Exams: \'Book a contact lens fitting\' / If No Exams: \'Bring your current CL Rx to us\']',
  },
  {
    id: 15,
    name: 'Sustainable & Eco-Friendly Eyewear',
    goal: 'Appeal to conscious consumers.',
    template:
      'Highlight a collection made from [RECYCLED OCEAN PLASTIC / BIO-ACETATE / RECLAIMED WOOD]. Talk about the intersection of style and sustainability. Tone: Minimalist & Luxury. CTA: \'Look good, feel good, do good. See our eco-collections.\'',
  },
  {
    id: 16,
    name: 'The Backup Pair Strategy',
    goal: 'Increase multi-pair sales.',
    template:
      'Write a post about the \'Optical Emergency\' – losing or breaking your only pair of glasses. Gently suggest that a backup pair is a necessity, not a luxury. Tone: Relatable & Witty. CTA: \'Don\'t get caught in the dark. Ask about our multi-pair specials.\'',
  },
  {
    id: 17,
    name: 'Insurance & FSA/HSA Deadlines',
    goal: 'Year-end push for sales.',
    template:
      'Remind followers that their vision benefits might expire on December 31st. Use the \'Use it or Lose it\' concept. Remind them they can use HSA/FSA funds for prescription sunglasses too. Tone: Friendly & Local. CTA: \'Max out your benefits before they\'re gone.\'',
  },
  {
    id: 18,
    name: 'Cleaning & Maintenance 101',
    goal: 'Engagement and value-add.',
    template:
      'Give a tip on the best way to clean lenses (and what NOT to use). Explain why a microfiber cloth and dedicated spray are worth it. Mention we offer free ultrasonic cleanings. Tone: Professional & Clinical. CTA: \'Drop by for a free adjustment and cleaning anytime.\'',
  },
  {
    id: 19,
    name: 'First-Time Glasses Wearers',
    goal: 'Empathy and excitement.',
    template:
      'Write a supportive post for someone getting their first pair of glasses. Acknowledge that it\'s a big change but focus on the \'HD world\' they are about to see. Tone: Friendly & Welcoming. CTA: \'We\'ll help you find a frame that feels like you.\'',
  },
  {
    id: 20,
    name: 'Eyewear for Face Shapes',
    goal: 'Show styling expertise.',
    template:
      'Give a quick tip on picking frames for a [SQUARE/ROUND/HEART] face shape. Focus on balancing proportions and expressing personality. Tone: [TONE]. CTA: \'Not sure what fits? Our stylists have an eye for this.\'',
  },
  {
    id: 21,
    name: 'Accessory Spotlight',
    goal: 'Add-on sales.',
    template:
      'Make eyewear accessories look cool. Highlight [CHIC CHAINS / DESIGNER CASES / SCENTED LENS CLEANER]. Talk about how they complete the look. Tone: Bold & Trendy. CTA: \'The little things that make a big difference. Shop accessories.\'',
  },
  {
    id: 22,
    name: 'Local Community & Shop Anniversary',
    goal: 'Brand building.',
    template:
      'Write a post celebrating [NUMBER] years in the [NEIGHBORHOOD] community. Thank the neighbors for supporting an independent local business. Tone: Friendly & Local. CTA: \'Stop in and say hi – we love our community.\'',
  },
  {
    id: 23,
    name: 'Eye Health: Dry Eye Awareness',
    goal: 'Clinical authority.',
    template:
      'Talk about the symptoms of Dry Eye (grittiness, redness, watering). Mention how it\'s often linked to screen time or AC. Suggest an evaluation. Tone: Professional & Clinical. CTA: [CTA]',
  },
  {
    id: 24,
    name: 'Seasonal Style',
    goal: 'Keep content fresh.',
    template:
      'Write about shifting your eyewear style for the [SEASON]. Suggest [WARM AMBERS AND TORTOISE FOR FALL / TRANSLUCENT PASTELS FOR SPRING]. Tone: [TONE]. CTA: \'Update your seasonal look with us.\'',
  },
  {
    id: 25,
    name: 'The Independent Difference',
    goal: 'Competitive advantage.',
    template:
      'Explain why shopping at an independent optical boutique matters. Focus on curated selection and expert fitting. Tone: Professional & Clinical. CTA: \'Experience the independent difference.\'',
  },
  {
    id: 26,
    name: 'Gift Cards & Gifting',
    goal: 'Holiday/Special occasion sales.',
    template:
      'Write a post about why an eyewear gift card is the perfect gift. Mention it\'s great for sunglasses. Tone: Friendly & Welcoming. CTA: \'Give the gift of great vision.\'',
  },
  {
    id: 27,
    name: 'New Year, New Look',
    goal: 'January motivation.',
    template:
      'Write a post about starting the year with a fresh perspective and a fresh pair of frames. Focus on reinventing your style. Tone: Bold & Trendy. CTA: \'New year, new you, new view. Book your styling appointment.\'',
  },
  {
    id: 28,
    name: 'Eye Health: Serious Awareness',
    goal: 'Establish clinical trust.',
    template:
      'Write an educational post about [CATARACTS/GLAUCOMA]. Explain the importance of early detection through regular exams. Tone: Professional & Clinical. CTA: [If Exams: \'Book your annual health check\' / If No Exams: \'Don\'t skip your annual exam – visit your OD and bring your Rx to us\']',
  },
  {
    id: 29,
    name: 'Short-Form Video Script',
    goal: 'Engaging video content.',
    template:
      'Write a script for a 30-second video about [TOPIC]. Include a Hook, 3 Body points, and a CTA. Provide visual cues. Tone: [TONE]. Ensure language sounds natural.',
  },
  {
    id: 30,
    name: 'Educational Video Script',
    goal: 'In-depth education.',
    template:
      'Write a script for a 60-90 second educational video about [TOPIC]. Intro: Hook problem. Content: Insider solution. Outro: Encourage visit. Tone: Professional & Clinical.',
  },
]

/**
 * Distribution strategy for calendar generation
 */
export const DISTRIBUTION_STRATEGY = {
  product_style: {
    percentage: 0.4,
    categories: [1, 6, 15, 20, 21, 24, 27],
    tones: ['Bold & Trendy', 'Luxury & Minimalist', 'Relatable & Witty'],
  },
  education_tech: {
    percentage: 0.3,
    categories: [2, 5, 12, 13, 18, 23, 28, 30],
    tones: ['Professional & Clinical'],
  },
  trust_community: {
    percentage: 0.2,
    categories: [3, 8, 9, 19, 22, 25, 26],
    tones: ['Friendly & Welcoming', 'Professional & Clinical'],
  },
  engagement_fun: {
    percentage: 0.1,
    categories: [7, 29],
    tones: ['Relatable & Witty'],
  },
}

export const FREQUENCY_MODELS = {
  '3_posts_per_week': {
    days: ['Tuesday', 'Thursday', 'Saturday'],
    sequence: ['education_tech', 'product_style', 'trust_community'],
  },
  '7_posts_per_week': {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    sequence: [
      'product_style',
      'education_tech',
      'engagement_fun',
      'product_style',
      'trust_community',
      'product_style',
      'trust_community',
    ],
  },
}

/**
 * Campaign themes data
 */
export const CAMPAIGN_THEMES = [
  {
    id: 'sunglasses_sale',
    name: 'Sunglasses Sale',
    goal: 'Drive sunwear sales',
    categories: [10, 11, 16, 24],
    post_sequence: [
      { step: 1, type: 'intro', category: 10, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 11, platform: 'ig_video' },
      { step: 3, type: 'showcase', category: 1, platform: 'ig_reel' },
      { step: 4, type: 'social_proof', category: 8, platform: 'fb_post' },
      { step: 5, type: 'urgency', category: 16, platform: 'email' },
      { step: 6, type: 'final_call', category: 24, platform: 'in_store_sign' },
    ],
  },
  {
    id: 'back_to_school',
    name: 'Back-to-School',
    goal: 'Increase pediatric exams/sales',
    categories: [4, 19],
    post_sequence: [
      { step: 1, type: 'intro', category: 4, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 19, platform: 'email' },
      { step: 3, type: 'showcase', category: 4, platform: 'ig_reel' },
      { step: 4, type: 'social_proof', category: 8, platform: 'fb_post' },
      { step: 5, type: 'final_call', category: 4, platform: 'ig_story' },
    ],
  },
  {
    id: 'digital_detox',
    name: 'The Digital Detox',
    goal: 'Promote computer/blue-light lenses',
    categories: [2, 12, 7],
    post_sequence: [
      { step: 1, type: 'intro', category: 2, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 12, platform: 'ig_video' },
      { step: 3, type: 'relatable', category: 7, platform: 'fb_post' },
      { step: 4, type: 'social_proof', category: 8, platform: 'email' },
      { step: 5, type: 'final_call', category: 12, platform: 'in_store_sign' },
    ],
  },
  {
    id: 'customer_appreciation',
    name: 'Customer Appreciation',
    goal: 'Social proof & retention',
    categories: [8, 22, 26],
    post_sequence: [
      { step: 1, type: 'intro', category: 22, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 25, platform: 'email' },
      { step: 3, type: 'showcase', category: 8, platform: 'fb_post' },
      { step: 4, type: 'social_proof', category: 26, platform: 'ig_story' },
      { step: 5, type: 'final_call', category: 22, platform: 'in_store_sign' },
    ],
  },
  {
    id: 'new_brand_launch',
    name: 'New Brand Launch',
    goal: 'Awareness for new inventory',
    categories: [1, 6, 15],
    post_sequence: [
      { step: 1, type: 'intro', category: 1, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 6, platform: 'ig_video' },
      { step: 3, type: 'showcase', category: 15, platform: 'ig_reel' },
      { step: 4, type: 'behind_the_scenes', category: 9, platform: 'ig_story' },
      { step: 5, type: 'urgency', category: 1, platform: 'email' },
      { step: 6, type: 'final_call', category: 6, platform: 'fb_post' },
    ],
  },
  {
    id: 'eye_health_month',
    name: 'Eye Health Month',
    goal: 'Establish clinical trust',
    categories: [23, 28, 30],
    post_sequence: [
      { step: 1, type: 'intro', category: 28, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 30, platform: 'ig_video' },
      { step: 3, type: 'showcase', category: 23, platform: 'fb_post' },
      { step: 4, type: 'social_proof', category: 8, platform: 'email' },
      { step: 5, type: 'urgency', category: 28, platform: 'in_store_sign' },
    ],
  },
  {
    id: 'insurance_fsa_push',
    name: 'Insurance/FSA Push',
    goal: 'End-of-year sales spike',
    categories: [17],
    post_sequence: [
      { step: 1, type: 'intro', category: 17, platform: 'ig_fb_post' },
      { step: 2, type: 'educational', category: 16, platform: 'email' },
      { step: 3, type: 'urgency', category: 17, platform: 'ig_story' },
      { step: 4, type: 'final_call', category: 17, platform: 'fb_post' },
    ],
  },
]

/**
 * Platform output specifications
 */
export const PLATFORM_SPECS = {
  ig_fb_post: { tone_bias: 'lifestyle', max_length: 300, hashtags: 3 },
  ig_video: { tone_bias: 'energetic', format: 'script', max_duration: 60 },
  ig_reel: { tone_bias: 'trendy', format: 'script', max_duration: 30 },
  fb_post: { tone_bias: 'relational', max_length: 500, hashtags: 1 },
  email: { tone_bias: 'detailed', format: 'html_structure', max_length: 2000 },
  in_store_sign: { tone_bias: 'punchy', max_length: 100, include_qr_placeholder: true },
  Instagram: { max_length: 300, hashtags: 3, format: 'caption' },
  Facebook: { max_length: 500, hashtags: 1, format: 'post' },
  TikTok: { format: 'script', max_duration: 60 },
  Email: { max_length: 2000, format: 'html_structure' },
  'In-Store Signage': { max_length: 100, format: 'headline' },
}

export const PLATFORM_TO_SPEC_KEY = {
  IG: 'ig_fb_post',
  FB: 'fb_post',
  TikTok: 'ig_video',
  Email: 'email',
  'In-Store Signage': 'in_store_sign',
}