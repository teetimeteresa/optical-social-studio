/**
 * Variation Engine ("The Remix")
 * Handles content variations: Short, Funny, Technical
 */

/**
 * Apply a short version remix
 * Reduces output to a single punchy sentence + 1 hashtag
 */
export function applyShortVariation(content) {
  return {
    original: content,
    variation: 'short',
    instructions: [
      'Reduce the generated content to ONE punchy sentence.',
      'Remove all fluff and adjectives.',
      'Keep only the core message and strongest hook.',
      'Append exactly 1 relevant hashtag.',
      'Maximum 100 characters.',
    ],
    description: 'Short & punchy version - one sentence, one hashtag',
  }
}

/**
 * Apply a funnier version remix
 * Injects an optical "Inside Joke" into the intro
 */
export function applyFunnyVariation(categoryId) {
  const jokes = {
    general: [
      'The struggle is real when your glasses are on your head and you\'re still looking for them.',
      'Nothing makes you feel more like a superhero than putting on a freshly cleaned pair of lenses.',
      'We\'ve seen more nose pads than a plastic surgeon. Okay, not really, but you get it.',
      'Warning: Trying on the right frame may cause spontaneous confidence.',
      'Our lens cleaner is so good, you might forget you\'re wearing glasses. (Kidding. You won\'t.)',
    ],
    blue_light: [
      'Your 3 PM screen slump is real, and no, it\'s not just because you skipped lunch.',
      'If your eyes could talk, they\'d ask for a blue light break around 2:47 PM.',
    ],
    kids: [
      'Kids break glasses faster than we can say "warranty." Good thing we know a thing or two about durable frames.',
      'Parenting is just constantly saying "don\'t sit on your glasses." We get it.',
    ],
  }

  // Select a joke pool based on category
  let jokePool = jokes.general
  if ([2, 12, 13].includes(categoryId)) jokePool = jokes.blue_light
  if ([4, 19].includes(categoryId)) jokePool = jokes.kids

  const randomJoke = jokePool[Math.floor(Math.random() * jokePool.length)]

  return {
    original: null,
    variation: 'funny',
    instructions: [
      `Start the generated content with this optical inside joke: "${randomJoke}"`,
      'Follow the joke with the main content seamlessly.',
      'Keep the tone light, self-deprecating, and relatable.',
      'End with the original CTA.',
    ],
    description: `Funnier version - injects "Inside Joke" intro`,
  }
}

/**
 * Apply a more technical version remix
 * Replaces lifestyle words with optical terminology
 */
export function applyTechnicalVariation() {
  const replacements = {
    'clearer vision': 'sharper visual acuity and reduced peripheral distortion',
    'comfortable': 'ergonomically optimized with precision-adjusted bridge fit',
    'lightweight': 'ultra-low density titanium construction for minimal cranial load',
    'stylish': 'aesthetically engineered with hand-polished acetate textures',
    'see better': 'achieve optimal refractive correction and contrast sensitivity',
    'fit': 'custom-adjusted alignment with calibrated hinge tension',
    'durable': 'impact-resistant with reinforced structural integrity',
    'clear lenses': 'anti-reflective coated, digitally surfaced freeform lenses',
    'color': 'spectrally tuned chromatically enhanced tint',
  }

  return {
    original: null,
    variation: 'technical',
    instructions: [
      'Replace lifestyle/everyday words with precise optical terminology.',
      `Use these specific replacements: ${JSON.stringify(replacements)}`,
      'Maintain the original structure and message, just upgrade the vocabulary.',
      'Keep the CTA intact.',
    ],
    description: 'More technical - replaces lifestyle words with optical terminology',
  }
}

/**
 * Apply a variation to a completed prompt
 */
export function applyVariation({
  builtPrompt,
  variationRequest,
  categoryId,
}) {
  if (!variationRequest) return { ...builtPrompt, variation: null }

  switch (variationRequest.toLowerCase()) {
    case 'short': {
      const shortVariant = applyShortVariation(builtPrompt.prompt)
      return {
        ...builtPrompt,
        variation: 'short',
        variationInstructions: shortVariant.instructions,
        variationDescription: shortVariant.description,
      }
    }

    case 'funny': {
      const funnyVariant = applyFunnyVariation(categoryId)
      return {
        ...builtPrompt,
        variation: 'funny',
        variationInstructions: funnyVariant.instructions,
        variationDescription: funnyVariant.description,
      }
    }

    case 'technical': {
      const techVariant = applyTechnicalVariation()
      return {
        ...builtPrompt,
        variation: 'technical',
        variationInstructions: techVariant.instructions,
        variationDescription: techVariant.description,
      }
    }

    case 'minimalist': {
      return {
        ...builtPrompt,
        variation: 'minimalist',
        variationInstructions: [
          'Reduce to the absolute minimum words needed.',
          'Use short, punchy sentences. No adjectives.',
          'Focus only on the key value proposition.',
        ],
        variationDescription: 'Minimalist - ultra concise version',
      }
    }

    default:
      return { ...builtPrompt, variation: null }
  }
}