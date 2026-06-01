/**
 * Content API
 * CRUD for generated_content and saved_content tables
 */

import { supabase } from '../supabase'

// ============================================================
// GENERATED CONTENT
// ============================================================

/**
 * Save a generated content record
 * @param {Object} content - The content to save
 * @param {number} content.category_id
 * @param {string} content.category_name
 * @param {string} content.platform
 * @param {string} content.tone
 * @param {string|null} content.variation
 * @param {string} content.brand_voice
 * @param {string} content.prompt_text
 * @param {string} [content.generated_text]
 * @param {string} [content.custom_context]
 * @param {boolean} content.exams_available_at_generation
 * @param {string} [content.source] - 'manual', 'calendar', 'campaign'
 * @param {string} [content.source_id]
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function saveGeneratedContent(content) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('generated_content')
    .insert({
      user_id: user.id,
      ...content,
    })
    .select()
    .single()

  return { data, error }
}

/**
 * Get generated content history for the current user
 * @param {Object} options
 * @param {number} [options.limit=20]
 * @param {number} [options.offset=0]
 * @param {number} [options.categoryId] - Filter by category
 * @param {string} [options.platform] - Filter by platform
 * @param {string} [options.source] - Filter by source
 * @returns {Promise<{data: Array, error: Error|null, count: number}>}
 */
export async function getGeneratedContent(options = {}) {
  const { limit = 20, offset = 0, categoryId, platform, source } = options
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: [], error: new Error('Not authenticated'), count: 0 }

  let query = supabase
    .from('generated_content')
    .select('*', { count: 'exact' })
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (categoryId) query = query.eq('category_id', categoryId)
  if (platform) query = query.eq('platform', platform)
  if (source) query = query.eq('source', source)

  const { data, error, count } = await query
  return { data: data || [], error, count: count || 0 }
}

/**
 * Update generated content (e.g., to add AI response text)
 * @param {string} id
 * @param {Object} updates
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function updateGeneratedContent(id, updates) {
  const { data, error } = await supabase
    .from('generated_content')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

/**
 * Delete generated content
 */
export async function deleteGeneratedContent(id) {
  const { error } = await supabase
    .from('generated_content')
    .delete()
    .eq('id', id)

  return { error }
}

// ============================================================
// SAVED CONTENT (Library)
// ============================================================

/**
 * Save/favorite content to user's library
 * @param {Object} content
 * @param {string} content.content_text
 * @param {string} [content.title]
 * @param {string} [content.platform]
 * @param {number} [content.category_id]
 * @param {string} [content.category_name]
 * @param {string} [content.tone]
 * @param {string[]} [content.hashtags]
 * @param {string} [content.collection] - 'General', 'Seasonal', 'Promos', 'Evergreen'
 * @param {string} [content.generated_content_id] - Link to source
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function saveToLibrary(content) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('saved_content')
    .insert({
      user_id: user.id,
      ...content,
    })
    .select()
    .single()

  return { data, error }
}

/**
 * Get saved content library
 * @param {Object} options
 * @param {string} [options.collection] - Filter by collection
 * @param {boolean} [options.favoritesOnly] - Show only favorites
 * @returns {Promise<{data: Array, error: Error|null}>}
 */
export async function getLibrary(options = {}) {
  const { collection, favoritesOnly } = options
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: [], error: new Error('Not authenticated') }

  let query = supabase
    .from('saved_content')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  if (collection) query = query.eq('collection', collection)
  if (favoritesOnly) query = query.eq('is_favorited', true)

  const { data, error } = await query
  return { data: data || [], error }
}

/**
 * Toggle favorite status
 */
export async function toggleFavorite(id) {
  const { data: item } = await supabase
    .from('saved_content')
    .select('is_favorited')
    .eq('id', id)
    .single()

  const { data, error } = await supabase
    .from('saved_content')
    .update({ is_favorited: !item?.is_favorited })
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

/**
 * Update saved content
 */
export async function updateSavedContent(id, updates) {
  const { data, error } = await supabase
    .from('saved_content')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

/**
 * Delete saved content
 */
export async function deleteSavedContent(id) {
  const { error } = await supabase
    .from('saved_content')
    .delete()
    .eq('id', id)

  return { error }
}

// ============================================================
// STATS & DASHBOARD
// ============================================================

/**
 * Get generation stats for dashboard
 */
export async function getGenerationStats() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { stats: null, error: new Error('Not authenticated') }

  // Total generated
  const { count: totalGenerated } = await supabase
    .from('generated_content')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  // Saved count
  const { count: savedCount } = await supabase
    .from('saved_content')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)

  // Recent activity (last 7 days)
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

  const { count: recentCount } = await supabase
    .from('generated_content')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .gte('created_at', sevenDaysAgo.toISOString())

  return {
    stats: {
      totalGenerated: totalGenerated || 0,
      savedCount: savedCount || 0,
      recentActivity: recentCount || 0,
    },
    error: null,
  }
}