/**
 * Campaigns API
 * CRUD for saved campaign structures
 */

import { supabase } from '../supabase'

/**
 * Save a campaign
 * @param {Object} campaign
 * @param {string} campaign.theme_id
 * @param {string} campaign.name
 * @param {string} campaign.goal
 * @param {Object} campaign.promo_details
 * @param {string} campaign.status
 * @param {string[]} campaign.post_ids
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function createCampaign(campaign) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: null, error: new Error('Not authenticated') }

  const { data, error } = await supabase
    .from('campaigns')
    .insert({
      user_id: user.id,
      ...campaign,
      total_posts: campaign.post_ids?.length || 0,
    })
    .select()
    .single()

  return { data, error }
}

/**
 * Get all campaigns for the current user
 * @param {Object} options
 * @param {string} [options.status] - Filter by status
 * @returns {Promise<{data: Array, error: Error|null}>}
 */
export async function getCampaigns(options = {}) {
  const { status } = options
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { data: [], error: new Error('Not authenticated') }

  let query = supabase
    .from('campaigns')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (status) query = query.eq('status', status)

  const { data, error } = await query
  return { data: data || [], error }
}

/**
 * Get a single campaign with its content
 * @param {string} id
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function getCampaign(id) {
  const { data, error } = await supabase
    .from('campaigns')
    .select(`
      *,
      generated_content!campaigns_post_ids_fkey (*)
    `)
    .eq('id', id)
    .single()

  return { data, error }
}

/**
 * Update campaign status
 */
export async function updateCampaignStatus(id, status) {
  const { data, error } = await supabase
    .from('campaigns')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

/**
 * Add generated post IDs to a campaign
 */
export async function addPostsToCampaign(campaignId, postIds) {
  // First get existing post_ids
  const { data: campaign } = await supabase
    .from('campaigns')
    .select('post_ids')
    .eq('id', campaignId)
    .single()

  const existingIds = campaign?.post_ids || []
  const mergedIds = [...new Set([...existingIds, ...postIds])]

  const { data, error } = await supabase
    .from('campaigns')
    .update({
      post_ids: mergedIds,
      total_posts: mergedIds.length,
      updated_at: new Date().toISOString(),
    })
    .eq('id', campaignId)
    .select()
    .single()

  return { data, error }
}

/**
 * Delete a campaign
 */
export async function deleteCampaign(id) {
  const { error } = await supabase
    .from('campaigns')
    .delete()
    .eq('id', id)

  return { error }
}