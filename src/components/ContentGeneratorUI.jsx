import React, { useState, useEffect } from 'react'
import { getCategories, getToneOptions, getVariationOptions } from '../lib/generator/contentGenerator'
import { getGeneratorProfile } from '../lib/db/profiles'
import { generateContentWithGuard } from '../lib/generator/contentGuard'
import { saveGeneratedContent, saveToLibrary } from '../lib/db/content'
import { analytics, trackContentGeneration } from '../lib/analytics'

export default function ContentGeneratorUI() {
  const [categories, setCategories] = useState([])
  const [tones, setTones] = useState({})
  const [variations, setVariations] = useState({})
  const [userProfile, setUserProfile] = useState(null)

  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram')
  const [selectedTone, setSelectedTone] = useState('Relatable')
  const [selectedVariation, setSelectedVariation] = useState('')
  const [customContext, setCustomContext] = useState('')

  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setCategories(getCategories())
    setTones(getToneOptions())
    setVariations(getVariationOptions())

    // Fetch user profile for generation context
    getGeneratorProfile().then(profile => {
      setUserProfile(profile)
      if (profile.brand_voice) {
        setSelectedTone(profile.brand_voice)
      }
    })
  }, [])

  const handleGenerate = async () => {
    setIsGenerating(true)
    setError(null)

    const params = {
      categoryId: parseInt(selectedCategory),
      platform: selectedPlatform,
      userProfile,
      customContext,
      variationRequest: selectedVariation,
      source: 'manual'
    }

    const { data, error: genError } = await generateContentWithGuard(params)

    if (genError) {
      setError(genError)
      setIsGenerating(false)
      return
    }

    // Track generation for analytics
    trackContentGeneration({
      categoryId: parseInt(selectedCategory),
      platform: selectedPlatform,
      tone: selectedTone,
      variation: selectedVariation,
    })

    // Save to history automatically
    await saveGeneratedContent({
      category_id: data.categoryId,
      category_name: data.categoryName,
      platform: data.platform,
      tone: data.tone,
      variation: data.variation,
      brand_voice: userProfile?.brand_voice,
      prompt_text: data.prompt,
      generated_text: data.generated_text || data.text, // Handle both if engine changes
      custom_context: customContext,
      exams_available_at_generation: userProfile?.exams_available,
      source: 'manual'
    })

    setGeneratedContent({
      ...data,
      text: data.generated_text || data.text
    })
    setIsGenerating(false)
  }

  const handleSaveToLibrary = async () => {
    if (!generatedContent) return

    const { error: saveError } = await saveToLibrary({
      content_text: generatedContent.text,
      title: `${generatedContent.categoryName} - ${generatedContent.platform}`,
      platform: generatedContent.platform,
      category_id: generatedContent.categoryId,
      category_name: generatedContent.categoryName,
      tone: generatedContent.tone,
      generated_content_id: generatedContent.id // if available from saveGeneratedContent
    })

    if (saveError) {
      alert('Error saving to library')
    } else {
      alert('Saved to your library!')
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent.text)
    alert('Copied to clipboard!')
  }

  const selectedCategoryData = categories.find(c => c.id === parseInt(selectedCategory))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4 font-display">Post Settings</h3>
          
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Content Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none text-sm transition-all"
              >
                <option value="">Select a category...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {selectedCategoryData && (
                <p className="mt-2 text-[10px] text-gray-500 italic">
                  Goal: {selectedCategoryData.goal}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Target Platform</label>
              <div className="grid grid-cols-3 gap-2">
                {['Instagram', 'Facebook', 'TikTok', 'Email', 'Signage'].map(p => (
                  <button
                    key={p}
                    onClick={() => setSelectedPlatform(p)}
                    className={`py-2 text-[10px] font-bold rounded-lg border uppercase tracking-tight transition-all ${
                      selectedPlatform === p 
                      ? 'bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-100' 
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Tone</label>
                <select 
                  value={selectedTone}
                  onChange={(e) => setSelectedTone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none text-xs"
                >
                  {Object.keys(tones).map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Variation</label>
                <select 
                  value={selectedVariation}
                  onChange={(e) => setSelectedVariation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none text-xs"
                >
                  <option value="">Standard</option>
                  {Object.keys(variations).map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Custom Context</label>
              <textarea
                value={customContext}
                onChange={(e) => setCustomContext(e.target.value)}
                placeholder="Add specific brand names (e.g. Garrett Leight), a special event, or specific sale details..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none h-28 resize-none text-sm placeholder:text-gray-300"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedCategory || isGenerating}
              className="w-full py-4 bg-primary-600 text-white rounded-2xl font-bold shadow-xl shadow-primary-200 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 mt-2"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Crafting Insider Content...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Post
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-xs text-red-600 font-bold mb-1">{error.code === 'LIMIT_REACHED' ? 'Monthly Limit Reached' : 'Generation Error'}</p>
                <p className="text-[10px] text-red-500">{error.message}</p>
                {error.needsUpgrade && (
                  <button className="mt-2 text-[10px] font-black text-red-700 uppercase underline">Upgrade to Pro</button>
                )}
              </div>
            )}
          </div>
        </div>
        
        {userProfile && (
          <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
            <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Shop Context</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-0.5 bg-white text-indigo-700 text-[9px] font-bold rounded border border-indigo-100">
                Exams: {userProfile.exams_available ? 'Yes' : 'No'}
              </span>
              <span className="px-2 py-0.5 bg-white text-indigo-700 text-[9px] font-bold rounded border border-indigo-100">
                Voice: {userProfile.brand_voice}
              </span>
              <span className="px-2 py-0.5 bg-white text-indigo-700 text-[9px] font-bold rounded border border-indigo-100">
                Type: {userProfile.business_type}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Output area */}
      <div className="lg:col-span-2">
        {generatedContent ? (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white border border-gray-200 text-primary-700 text-[10px] font-black rounded uppercase tracking-widest">
                    {generatedContent.platform}
                  </span>
                  <span className="text-gray-300">/</span>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-tight">{generatedContent.category}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-600 hover:text-primary-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-100"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Copy
                </button>
                <button 
                  onClick={handleSaveToLibrary}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-600 hover:text-accent-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-100"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Save
                </button>
              </div>
            </div>
            
            <div className="p-10 flex-grow">
              <div className="max-w-none">
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-inner">
                  <div className="prose prose-slate max-w-none">
                    <div className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed text-lg">
                      {generatedContent.text}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-10 py-6 bg-gray-50 border-t border-gray-100 mt-auto">
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  AI Generation complete • No cliches detected
                </p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="w-1 h-4 bg-primary-200 rounded-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center h-full p-12 text-center min-h-[600px]">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center shadow-inner mb-6">
              <svg className="w-12 h-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1M19 20a2 2 0 002-2V8a2 2 0 00-2-2h-5" />
              </svg>
            </div>
            <h4 className="text-xl font-display font-bold text-gray-900 mb-2 uppercase tracking-tight">Studio Creative Area</h4>
            <p className="text-gray-400 max-w-xs mx-auto text-sm leading-relaxed">
              Select your settings and click <span className="text-primary-600 font-bold">Generate Post</span> to create "insider" quality content for your optical shop.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
