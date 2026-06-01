import React, { useState, useEffect } from 'react'
import campaignGenerator from '../lib/generator/campaignGenerator'
import { getGeneratorProfile } from '../lib/db/profiles'
import { checkGenerationAvailability, generateContentWithGuard } from '../lib/generator/contentGuard'
import { saveGeneratedContent, saveToLibrary } from '../lib/db/content'
import { analytics } from '../lib/analytics'

export default function CampaignGeneratorUI() {
  const [themes, setThemes] = useState([])
  const [selectedThemeId, setSelectedThemeId] = useState(null)
  const [promoDetails, setPromoDetails] = useState({
    offer: '',
    dates: '',
    extra: ''
  })
  const [loading, setLoading] = useState(false)
  const [campaign, setCampaign] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [availability, setAvailability] = useState(null)
  const [draftingId, setDraftingId] = useState(null)
  const [draftedPosts, setDraftedPosts] = useState({})

  useEffect(() => {
    setThemes(campaignGenerator.getCampaignThemes())
    getGeneratorProfile().then(profile => {
      setUserProfile(profile)
    })
    checkGenerationAvailability().then(res => {
      setAvailability(res)
    })
  }, [])

  const handleGenerateCampaign = async () => {
    if (!selectedThemeId) return
    if (availability && !availability.available && availability.planTier === 'starter') {
      alert(availability.reason || 'Upgrade to Pro to use the Campaign Generator.')
      return
    }

    setLoading(true)
    analytics.campaignCreated({ themeId: selectedThemeId, postCount: campaignGenerator.getCampaignThemes().find(t => t.id === selectedThemeId)?.postCount || 0 })
    
    // Simulate delay
    setTimeout(() => {
      const result = campaignGenerator.generateCampaign(selectedThemeId, {
        exams_available: userProfile?.exams_available ?? true,
        brand_voice: userProfile?.brand_voice ?? 'Relatable',
        shop_name: userProfile?.shop_name || 'Our Boutique',
        location: userProfile?.location || 'Downtown',
        promoDetails: promoDetails.offer ? promoDetails : {}
      })
      setCampaign(result)
      setLoading(false)
    }, 1500)
  }

  const handleDraftPost = async (post, idx) => {
    setDraftingId(idx)
    
    const params = {
      categoryId: post.categoryId || 1, // Fallback to category 1 if missing
      platform: post.platformName,
      userProfile,
      customContext: post.prompt, // Use the generated prompt as context/inspiration
      source: 'campaign'
    }

    const { data, error } = await generateContentWithGuard(params)

    if (error) {
      alert(error.message)
    } else {
      setDraftedPosts({
        ...draftedPosts,
        [idx]: data.text
      })

      // Save to history
      await saveGeneratedContent({
        category_id: data.categoryId,
        category_name: data.categoryName,
        platform: data.platform,
        tone: data.tone,
        brand_voice: userProfile?.brand_voice,
        prompt_text: data.prompt,
        generated_text: data.text,
        exams_available_at_generation: userProfile?.exams_available,
        source: 'campaign'
      })
    }
    
    setDraftingId(null)
  }

  const handleSaveToLibrary = async (idx) => {
    const text = draftedPosts[idx]
    if (!text) return

    const post = campaign.posts[idx]
    
    const { error } = await saveToLibrary({
      content_text: text,
      title: `${campaign.theme.name} - Post ${idx + 1}`,
      platform: post.platformName,
      category_name: post.categoryName,
      tone: userProfile?.brand_voice,
      source: 'campaign'
    })

    if (error) {
      alert('Error saving')
    } else {
      alert('Saved!')
    }
  }

  if (campaign) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black rounded uppercase tracking-widest">
                Campaign Active
              </span>
              <h2 className="text-xl font-bold text-gray-900">{campaign.theme.name}</h2>
            </div>
            <p className="text-sm text-gray-500">Goal: {campaign.theme.goal}</p>
          </div>
          <button 
            onClick={() => setCampaign(null)}
            className="text-sm font-bold text-gray-400 hover:text-gray-600"
          >
            Start New Campaign
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Campaign Posts */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest">Post Sequence ({campaign.posts.length} items)</h3>
            <div className="space-y-4">
              {campaign.posts.map((post, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:border-green-200 transition-all">
                  <div className="px-6 py-3 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500">Post #{idx + 1} — {post.platformName}</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                      Day {campaign.schedule.schedule[idx]?.suggestedDay}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-1">
                        {draftedPosts[idx] ? (
                          <div className="bg-slate-50 rounded-xl p-4 text-sm text-gray-700 font-sans whitespace-pre-wrap mb-4 border border-green-100">
                            {draftedPosts[idx]}
                          </div>
                        ) : (
                          <div className="bg-slate-50 rounded-xl p-4 text-sm text-gray-500 font-mono whitespace-pre-wrap mb-4 italic">
                            {post.prompt}
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                           <button 
                             onClick={() => handleDraftPost(post, idx)}
                             disabled={draftingId === idx}
                             className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                               draftedPosts[idx] 
                                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' 
                                : 'bg-green-600 text-white hover:bg-green-700'
                             }`}
                           >
                            {draftingId === idx ? 'Generating...' : draftedPosts[idx] ? 'Regenerate' : 'Draft Content'}
                          </button>
                          {draftedPosts[idx] && (
                            <>
                              <button 
                                onClick={() => {
                                  navigator.clipboard.writeText(draftedPosts[idx]);
                                  alert('Copied!');
                                }}
                                className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors"
                              >
                                Copy Text
                              </button>
                              <button 
                                onClick={() => handleSaveToLibrary(idx)}
                                className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors"
                              >
                                Save to Library
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar / Schedule */}
          <div className="space-y-6">
             <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4">Recommended Schedule</h3>
                <div className="space-y-4">
                  {campaign.schedule.schedule.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-bold text-xs">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{item.suggestedDay}</p>
                        <p className="text-[10px] text-gray-400">Launch Post #{item.post}</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 mt-4 border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 uppercase font-black mb-1">Total Duration</p>
                    <p className="text-sm font-bold text-gray-900">{campaign.schedule.totalDuration}</p>
                  </div>
                </div>
             </div>
             
             <div className="bg-green-900 rounded-2xl p-6 text-white shadow-xl shadow-green-100">
                <h4 className="font-bold mb-2">Campaign Strategy</h4>
                <p className="text-xs text-green-100 leading-relaxed">
                  This campaign is optimized for {campaign.theme.goal.toLowerCase()}. Follow the sequence to build awareness, desire, and finally conversion.
                </p>
             </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Build a High-Converting Campaign</h2>
            <p className="text-gray-500">Select a theme and let AI craft your entire multi-post marketing sequence.</p>
          </div>

          <div className="space-y-8">
            {/* Theme Selection */}
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-4 text-center">Step 1: Choose a Campaign Theme</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {themes.map(theme => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedThemeId(theme.id)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      selectedThemeId === theme.id 
                        ? 'border-green-600 bg-green-50/30' 
                        : 'border-gray-100 hover:border-gray-200 bg-gray-50/30'
                    }`}
                  >
                    <h4 className={`font-bold mb-1 ${selectedThemeId === theme.id ? 'text-green-700' : 'text-gray-900'}`}>{theme.name}</h4>
                    <p className="text-[10px] text-gray-500 line-clamp-2">{theme.goal}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[9px] font-black bg-white px-2 py-0.5 rounded border border-gray-100 text-gray-400 uppercase">
                        {theme.postCount} Posts
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Promo Details */}
            <div className={`space-y-4 transition-all duration-500 ${selectedThemeId ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest text-center mb-4">Step 2: Add Your Promotion Details (Optional)</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase px-1">Specific Offer</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 20% off all designer frames"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-100 focus:outline-none focus:border-green-300 transition-colors text-gray-900"
                    value={promoDetails.offer}
                    onChange={e => setPromoDetails({...promoDetails, offer: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase px-1">Campaign Dates</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Next weekend only!"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-100 focus:outline-none focus:border-green-300 transition-colors text-gray-900"
                    value={promoDetails.dates}
                    onChange={e => setPromoDetails({...promoDetails, dates: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="pt-6 flex justify-center">
              <button
                disabled={!selectedThemeId || loading}
                onClick={handleGenerateCampaign}
                className={`px-12 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 flex items-center gap-3 ${
                  !selectedThemeId || loading
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-green-600 text-white shadow-green-100 hover:bg-green-700'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Building Campaign...
                  </>
                ) : (
                  'Generate Full Sequence'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
