import React, { useState, useEffect } from 'react'
import calendarGenerator from '../lib/generator/calendarGenerator'
import { getGeneratorProfile } from '../lib/db/profiles'
import { checkGenerationAvailability, generateContentWithGuard } from '../lib/generator/contentGuard'
import { saveGeneratedContent } from '../lib/db/content'
import { analytics } from '../lib/analytics'

export default function CalendarUI() {
  const [calendar, setCalendar] = useState(null)
  const [loading, setLoading] = useState(false)
  const [userProfile, setUserProfile] = useState(null)
  const [availability, setAvailability] = useState(null)
  const [draftingId, setDraftingId] = useState(null)
  const [draftedContent, setDraftedContent] = useState({})

  useEffect(() => {
    getGeneratorProfile().then(profile => {
      setUserProfile(profile)
    })
    checkGenerationAvailability().then(res => {
      setAvailability(res)
    })
  }, [])

  const handleGenerateCalendar = async () => {
    if (availability && !availability.available && availability.planTier === 'starter') {
      alert(availability.reason || 'Upgrade to Pro to use the 30-Day Calendar.')
      return
    }
    
    setLoading(true)
    analytics.calendarViewed()
    // Simulate a bit of delay for effect
    setTimeout(() => {
      const newCalendar = calendarGenerator.generateCalendar({
        exams_available: userProfile?.exams_available ?? true,
        brand_voice: userProfile?.brand_voice ?? 'Relatable',
        business_type: userProfile?.business_type ?? 'Boutique',
        posts_per_week: 3 // Default for now
      })
      setCalendar(newCalendar)
      setLoading(false)
    }, 1000)
  }

  const handleDraftContent = async (item, index) => {
    setDraftingId(index)
    
    const params = {
      categoryId: item.categoryId,
      platform: item.platform,
      userProfile,
      source: 'calendar'
    }

    const { data, error } = await generateContentWithGuard(params)

    if (error) {
      alert(error.message)
    } else {
      setDraftedContent({
        ...draftedContent,
        [index]: data.text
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
        source: 'calendar'
      })
    }
    
    setDraftingId(null)
  }

  if (!calendar && !loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center">
        <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Generate Your 30-Day Strategy</h3>
        <p className="text-gray-500 max-w-sm mx-auto mb-8">
          Get a full month of "insider" quality content tailored to your shop's services and brand voice.
        </p>
        <button
          onClick={handleGenerateCalendar}
          className="px-8 py-3 bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-200 hover:bg-primary-700 transition-all active:scale-95"
        >
          Generate Calendar
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-gray-200 p-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-500 font-medium">Curating 30 days of high-end content...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Your 30-Day Content Plan</h2>
          <p className="text-sm text-gray-500">Preview and customize your upcoming posts.</p>
        </div>
        <button
          onClick={handleGenerateCalendar}
          className="text-sm font-bold text-primary-600 hover:text-primary-700"
        >
          Regenerate
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(weekNum => (
          <div key={weekNum} className="space-y-3">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Week {weekNum}</h3>
            <div className="space-y-2">
              {calendar.filter(item => item.week === weekNum).map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:border-primary-200 transition-all cursor-pointer group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{item.day}</span>
                    <span className="px-2 py-0.5 bg-gray-50 text-gray-500 text-[9px] font-black rounded uppercase tracking-tighter">
                      {item.platform}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 line-clamp-1 mb-1">{item.categoryName}</h4>
                  <p className="text-[10px] text-gray-500 italic mb-3">Tone: {item.tone}</p>
                  
                  {draftedContent[idx] ? (
                    <div className="bg-slate-50 p-2 rounded-lg mb-3">
                      <p className="text-[10px] text-gray-600 line-clamp-3 leading-tight">{draftedContent[idx]}</p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard.writeText(draftedContent[idx]);
                          alert('Copied!');
                        }}
                        className="mt-2 text-[9px] font-black text-primary-600 uppercase"
                      >
                        Copy Text
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDraftContent(item, idx);
                      }}
                      disabled={draftingId === idx}
                      className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-bold group-hover:bg-primary-600 group-hover:text-white transition-colors disabled:opacity-50"
                    >
                      {draftingId === idx ? 'Generating...' : 'Draft Content'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
