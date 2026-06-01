import React, { useState, useEffect } from 'react'
import { getCategories, getToneOptions, getVariationOptions } from '../lib/generator/contentGenerator'

export default function ContentGeneratorUI() {
  const [categories, setCategories] = useState([])
  const [tones, setTones] = useState({})
  const [variations, setVariations] = useState({})
  
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram')
  const [selectedTone, setSelectedTone] = useState('Relatable')
  const [selectedVariation, setSelectedVariation] = useState('')
  const [customContext, setCustomContext] = useState('')
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)

  useEffect(() => {
    setCategories(getCategories())
    setTones(getToneOptions())
    setVariations(getVariationOptions())
  }, [])

  const handleGenerate = () => {
    setIsGenerating(true)
    // Mock generation for now - in real app would call buildAIPayload and then a backend function
    setTimeout(() => {
      setGeneratedContent({
        platform: selectedPlatform,
        category: categories.find(c => c.id === parseInt(selectedCategory))?.name || 'Content',
        text: `This is a mock generated post for ${selectedPlatform} about ${selectedCategory}. 
        
The expert styling you deserve is just a visit away. Don't settle for "good enough" when it comes to your vision. 

#OpticalStyle #BoutiqueEyewear #InsiderOptician`,
      })
      setIsGenerating(false)
    }, 1500)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent.text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Post Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="">Select a category...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
              <div className="grid grid-cols-3 gap-2">
                {['Instagram', 'Facebook', 'TikTok', 'Email', 'Signage'].map(p => (
                  <button
                    key={p}
                    onClick={() => setSelectedPlatform(p)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      selectedPlatform === p 
                      ? 'bg-primary-50 border-primary-500 text-primary-700' 
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
              <select 
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {Object.keys(tones).map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Variation (Optional)</label>
              <select 
                value={selectedVariation}
                onChange={(e) => setSelectedVariation(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="">None</option>
                {Object.keys(variations).map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Custom Context (Optional)</label>
              <textarea
                value={customContext}
                onChange={(e) => setCustomContext(e.target.value)}
                placeholder="Add specific details, brand names, or event info..."
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none h-24 resize-none text-sm"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedCategory || isGenerating}
              className="w-full py-3 bg-primary-600 text-white rounded-xl font-bold shadow-lg shadow-primary-200 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : 'Generate Content'}
            </button>
          </div>
        </div>
      </div>

      {/* Output area */}
      <div className="lg:col-span-2">
        {generatedContent ? (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-full flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded uppercase tracking-wider">
                  {generatedContent.platform}
                </span>
                <span className="text-gray-400">/</span>
                <span className="text-sm font-medium text-gray-600">{generatedContent.category}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleCopy}
                  className="p-2 text-gray-500 hover:text-primary-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-100"
                  title="Copy to clipboard"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
                <button 
                  className="p-2 text-gray-500 hover:text-accent-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-gray-100"
                  title="Save to library"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-8 flex-grow">
              <div className="prose prose-slate max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed text-lg italic">
                  {generatedContent.text}
                </pre>
              </div>
            </div>

            <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 mt-auto">
              <p className="text-xs text-gray-400 italic">
                Note: This content is generated based on your shop's unique profile (Exams Available, Brand Voice: {selectedTone}).
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center h-full p-12 text-center min-h-[500px]">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1M19 20a2 2 0 002-2V8a2 2 0 00-2-2h-5" />
              </svg>
            </div>
            <h4 className="text-gray-900 font-bold mb-2">No content generated yet</h4>
            <p className="text-gray-500 max-w-xs mx-auto">
              Select a category and platform on the left to start generating high-quality optical content.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
