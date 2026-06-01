/**
 * Database API
 * Central export for all database interaction modules
 */

export { getProfile, upsertProfile, updateProfile, isOnboardingComplete, getGeneratorProfile } from './profiles.js'
export {
  saveGeneratedContent, getGeneratedContent, updateGeneratedContent, deleteGeneratedContent,
  saveToLibrary, getLibrary, toggleFavorite, deleteSavedContent,
  getGenerationStats,
} from './content.js'
export { getSubscription, createFreeSubscription, canGenerate, getRemainingGenerations, getPlanDetails } from './subscriptions.js'
export { createCampaign, getCampaigns, getCampaign, updateCampaignStatus, addPostsToCampaign, deleteCampaign } from './campaigns.js'
export {
  getLocations, getLocation, createLocation, updateLocation, deleteLocation,
  reorderLocations, getLocationEngineProfile, countActiveLocations, duplicateLocation,
} from './locations.js'