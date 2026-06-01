/**
 * Profiles API
 * CRUD operations for the profiles table (business onboarding)
 */

import { supabase } from '../supabase'

/**
 * Get the current user's business profile
 * @returns {Promise<{profile: Object|null, error: Error|null}>}
 */
export async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { profile: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  return { profile: data, error }
}

/**
 * Create or update a business profile
 * @param {Object} profileData
 * @returns {Promise<{profile: Object|null, error: Error|null}>}
 */
export async function upsertProfile(profileData) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { profile: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      user_id: user.id,
      ...profileData,
      onboarding_completed: true,
    })
    .select()
    .single()

  return { profile: data, error }
}

/**
 * Update specific profile fields
 * @param {Object} updates - Partial profile data
 * @returns {Promise<{profile: Object|null, error: Error|null}>}
 */
export async function updateProfile(updates) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { profile: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('user_id', user.id)
    .select()
    .single()

  return { profile: data, error }
}

/**
 * Check if onboarding is complete
 * @returns {Promise<boolean>}
 */
export async function isOnboardingComplete() {
  const { profile } = await getProfile()
  return profile?.onboarding_completed === true
}

/**
 * Get critical profile fields for content engine
 * Returns only the fields the generator needs
 * @returns {Promise<Object>}
 */
export async function getGeneratorProfile() {
  const { profile, error } = await getProfile()
  if (error || !profile) {
    return {
      exams_available: true,
      brand_voice: 'Relatable',
      business_type: 'Boutique',
      shop_name: '',
      location: '',
    }
  }

  return {
    exams_available: profile.exams_available,
    brand_voice: profile.brand_voice,
    business_type: profile.business_type,
    shop_name: profile.shop_name,
    location: profile.location,
  }
}