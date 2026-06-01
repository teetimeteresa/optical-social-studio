/**
 * Locations API
 * Multi-location management for Agency tier users.
 *
 * Architecture: Each user has ONE profile but MANY locations.
 * - Starter/Pro: 1 location (the user's primary shop)
 * - Agency: Up to 10 locations
 *
 * The content generator reads from the active location's profile
 * for per-location configuration (exams_available, brand_voice, etc.)
 */

import { supabase } from '../supabase'

/**
 * Get all locations for the current user
 * @param {Object} [options]
 * @param {boolean} [options.activeOnly=false] - Only return active locations
 * @returns {Promise<{data: Array, error: Error|null}>}
 */
export async function getLocations(options = {}) {
  const { activeOnly = false } = options
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: [], error: new Error('Not authenticated') }

  let query = supabase
    .from('locations')
    .select('*')
    .eq('user_id', user.id)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (activeOnly) {
    query = query.eq('is_active', true)
  }

  const { data, error } = await query
  return { data: data || [], error }
}

/**
 * Get a single location by ID
 * @param {string} id
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function getLocation(id) {
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .eq('id', id)
    .single()

  return { data, error }
}

/**
 * Create a new location
 * @param {Object} locationData
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function createLocation(locationData) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('locations')
    .insert({
      user_id: user.id,
      ...locationData,
    })
    .select()
    .single()

  return { data, error }
}

/**
 * Update a location
 * @param {string} id
 * @param {Object} updates
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function updateLocation(id, updates) {
  const { data, error } = await supabase
    .from('locations')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

/**
 * Delete a location
 * @param {string} id
 * @returns {Promise<{error: Error|null}>}
 */
export async function deleteLocation(id) {
  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id)

  return { error }
}

/**
 * Reorder locations (drag & drop)
 * @param {Array<{id: string, sort_order: number}>} orderedList
 * @returns {Promise<{error: Error|null}>}
 */
export async function reorderLocations(orderedList) {
  // Use a transaction-like approach via Promise.all
  const updates = orderedList.map((item) =>
    supabase
      .from('locations')
      .update({ sort_order: item.sort_order })
      .eq('id', item.id)
  )

  const results = await Promise.all(updates)
  const error = results.find((r) => r.error)?.error || null
  return { error }
}

/**
 * Get the engine profile for a specific location
 * Returns only fields the content generator needs
 * Falls back to the user's main profile if no location specified
 *
 * @param {string} [locationId] - Optional, uses first active location if not set
 * @returns {Promise<Object>}
 */
export async function getLocationEngineProfile(locationId) {
  if (locationId) {
    const { data: location } = await supabase
      .from('locations')
      .select('exams_available, brand_voice, business_type, shop_name, location')
      .eq('id', locationId)
      .single()

    if (location) {
      return location
    }
  }

  // Fallback: get first active location
  const { data: firstLocation } = await supabase
    .from('locations')
    .select('exams_available, brand_voice, business_type, shop_name, location')
    .eq('user_id', (await supabase.auth.getUser()).data?.user?.id)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .limit(1)
    .single()

  if (firstLocation) {
    return firstLocation
  }

  // Ultimate fallback: return defaults
  return {
    exams_available: true,
    brand_voice: 'Relatable',
    business_type: 'Boutique',
    shop_name: 'My Optical Shop',
    location: '',
  }
}

/**
 * Count active locations for the current user
 * Used by feature access middleware for plan enforcement
 * @returns {Promise<number>}
 */
export async function countActiveLocations() {
  const { error, data } = await supabase.rpc('count_active_locations', {
    p_user_id: (await supabase.auth.getUser()).data?.user?.id,
  })

  if (error) {
    console.error('Failed to count locations:', error)
    return 1 // Conservative fallback
  }

  return data || 1
}

/**
 * Duplicate a location (for quick setup of similar shops)
 * @param {string} sourceId - Location ID to copy
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function duplicateLocation(sourceId) {
  const { data: source } = await getLocation(sourceId)
  if (!source) return { data: null, error: new Error('Source location not found') }

  const { data, error } = await createLocation({
    shop_name: `${source.shop_name} (Copy)`,
    location: source.location,
    address: source.address,
    phone: source.phone,
    email: source.email,
    shop_type: source.shop_type,
    exams_available: source.exams_available,
    brand_voice: source.brand_voice,
    business_type: source.business_type,
    social_platforms: source.social_platforms,
    specialties: source.specialties,
    content_frequency: source.content_frequency,
  })

  return { data, error }
}