// Supabase Edge Function: AI Content Generation
// Deploy with: supabase functions deploy generate-content
// Serves as the backend AI API, handling prompt building,
// LLM calls, usage tracking, and subscription enforcement.

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // 1. Authenticate the user via the Authorization header
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'Missing Authorization header' } }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Initialize Supabase client with the user's JWT
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
      { global: { headers: { Authorization: authHeader } } }
    )

    // Get the authenticated user
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser()
    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: { code: 'UNAUTHORIZED', message: 'Invalid or expired session' } }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 2. Parse the request body
    const body = await req.json()
    const {
      prompt,           // The AI prompt string (built client-side via buildPrompt)
      systemInstruction, // System instruction for the AI
      metadata = {},    // { categoryId, categoryName, platform, tone, variation }
      source = 'manual', // 'manual', 'calendar', 'campaign'
    } = body

    if (!prompt) {
      return new Response(
        JSON.stringify({ error: { code: 'MISSING_PROMPT', message: 'Prompt is required' } }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 3. Check subscription and usage limits
    const { data: subscription, error: subError } = await supabaseClient
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (subError || !subscription) {
      return new Response(
        JSON.stringify({ error: { code: 'NO_SUBSCRIPTION', message: 'No subscription found' } }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Check if the user has hit their generation limit
    if (subscription.monthly_generations_used >= subscription.monthly_generation_limit) {
      return new Response(
        JSON.stringify({
          error: {
            code: 'LIMIT_REACHED',
            message: `You've reached your monthly limit of ${subscription.monthly_generation_limit} generations. Upgrade your plan to continue.`,
            needsUpgrade: subscription.plan_tier !== 'pro' && subscription.plan_tier !== 'agency',
          },
        }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // Check subscription status
    if (subscription.status === 'canceled' || subscription.status === 'past_due') {
      return new Response(
        JSON.stringify({
          error: { code: 'PAYMENT_REQUIRED', message: 'Please update your billing information to continue.' },
        }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 4. Choose LLM provider
    const provider = Deno.env.get('AI_PROVIDER') || 'openai'

    let generatedContent

    if (provider === 'openai') {
      generatedContent = await callOpenAI({
        systemInstruction,
        prompt,
        metadata,
      })
    } else if (provider === 'gemini') {
      generatedContent = await callGemini({
        systemInstruction,
        prompt,
        metadata,
      })
    } else {
      // Fallback: use a simple template-based generator for demo/testing
      generatedContent = await callFallbackGenerator({
        systemInstruction,
        prompt,
        metadata,
      })
    }

    // 5. Increment the user's generation usage count
    const { error: incrementError } = await supabaseClient.rpc(
      'increment_generation_usage',
      { p_user_id: user.id }
    )

    if (incrementError) {
      console.error('Failed to increment usage:', incrementError)
      // Non-fatal - the generation succeeded, just usage tracking failed
    }

    // 6. Save the generated content to the log
    const { error: saveError } = await supabaseClient
      .from('generated_content')
      .insert({
        user_id: user.id,
        category_id: metadata.categoryId || 0,
        category_name: metadata.categoryName || 'Custom',
        platform: metadata.platform || 'Instagram',
        tone: metadata.tone || 'Relatable & Witty',
        variation: metadata.variation || null,
        brand_voice: metadata.brandVoice || 'Relatable',
        prompt_text: prompt,
        generated_text: generatedContent.text,
        hashtags: generatedContent.hashtags || [],
        custom_context: metadata.customContext || null,
        exams_available_at_generation: true,
        source,
        is_draft: false,
      })

    if (saveError) {
      console.error('Failed to save generated content:', saveError)
    }

    // 7. Return the generated content
    return new Response(
      JSON.stringify({
        data: {
          text: generatedContent.text,
          hashtags: generatedContent.hashtags || [],
          metadata: {
            ...metadata,
            generatedAt: new Date().toISOString(),
            model: generatedContent.model || provider,
            usage: {
              remaining: subscription.monthly_generation_limit - subscription.monthly_generations_used - 1,
              totalLimit: subscription.monthly_generation_limit,
              planTier: subscription.plan_tier,
            },
          },
        },
        error: null,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err) {
    console.error('Generation error:', err)
    return new Response(
      JSON.stringify({ error: { code: 'GENERATION_ERROR', message: err.message || 'Unexpected error' } }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})

/**
 * Call OpenAI API
 */
async function callOpenAI({ systemInstruction, prompt, metadata }) {
  const apiKey = Deno.env.get('OPENAI_API_KEY')
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY not configured')
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemInstruction || 'You are a seasoned optical marketing expert.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: metadata.platform === 'Email' ? 800 : 500,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`OpenAI API error: ${response.status} - ${err}`)
  }

  const result = await response.json()
  const text = result.choices?.[0]?.message?.content || ''

  return {
    text,
    hashtags: extractHashtags(text),
    model: 'gpt-4o',
  }
}

/**
 * Call Google Gemini API
 */
async function callGemini({ systemInstruction, prompt, metadata }) {
  const apiKey = Deno.env.get('GEMINI_API_KEY')
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured')
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: `${systemInstruction || 'You are a seasoned optical marketing expert.'}\n\n${prompt}` },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: metadata.platform === 'Email' ? 800 : 500,
        },
      }),
    }
  )

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Gemini API error: ${response.status} - ${err}`)
  }

  const result = await response.json()
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text || ''

  return {
    text,
    hashtags: extractHashtags(text),
    model: 'gemini-2.0-flash',
  }
}

/**
 * Fallback template-based generator (for demo/testing when no AI API key is set)
 */
async function callFallbackGenerator({ prompt, metadata }) {
  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const categoryTemplates = {
    'New Arrivals': `The details you don't see at first glance are usually the ones that matter most.\n\nOur latest collection has arrived, featuring hand-finished frames that balance craftsmanship with everyday wearability. From precision-adjusted titanium hinges to warm acetate textures, every frame tells a story.\n\nCome experience the difference in person.`,
    'Blue Light': `That 3 PM screen slump? It's real.\n\nYour eyes work hard — give them the support they deserve with premium blue-light filtering lenses that reduce digital eye strain without compromising clarity.\n\nAsk us about our lens technology on your next visit.`,
    'Optical Humor': `The struggle is real when your glasses are on your head and you're still looking for them. 😅\n\nTag a friend who does this.`,
    'Sunglasses': `UV rays don't take a vacation — and neither should your eye protection.\n\nYear-round sunwear isn't just stylish; it's essential. Browse our curated sun collection featuring polarized options for driving and outdoor adventures.`,
  }

  // Find matching template
  let text = 'Generated content for your post. The bridge fit on your frames is where comfort meets style.'
  for (const [key, template] of Object.entries(categoryTemplates)) {
    if (prompt.includes(key)) {
      text = template
      break
    }
  }

  return {
    text,
    hashtags: ['#OpticalStyle', '#IndependentOptical', '#EyeCare'],
    model: 'fallback',
  }
}

/**
 * Extract hashtags from generated text
 */
function extractHashtags(text) {
  const hashtagRegex = /#\w+/g
  return text.match(hashtagRegex) || []
}