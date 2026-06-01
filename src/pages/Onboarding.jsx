import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({
    shopName: '',
    location: '',
    shopType: 'independent',
    hasExams: true, // Prominent toggle requested by lead
    locations: '1',
    priceRange: 'mid-range',
    services: [],
    socialPlatforms: ['Instagram'],
    brandVoice: 'professional',
    targetAudience: 'general',
    specialties: [],
    contentFrequency: 'weekly',
  })

  const specialtiesList = [
    'Pediatric Vision', 'Geriatric Care', 'Sports Vision', 
    'Low Vision Aids', 'Dry Eye Treatment', 'Myopia Management',
    'Contact Lens Fitting', 'Designer Frames', 'Handcrafted Eyewear'
  ]

  const platforms = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'Twitter/X', 'YouTube']
  
  const servicesList = [
    { id: 'glasses', label: 'Prescription Glasses' },
    { id: 'sunglasses', label: 'Sunglasses' },
    { id: 'repairs', label: 'Frame Repairs' },
    { id: 'adjustments', label: 'Adjustments' },
    { id: 'insurance', label: 'Insurance Accepted' },
    { id: 'mobile', label: 'Mobile Service' },
  ]

  const voices = [
    { id: 'professional', label: 'Professional', desc: 'Expert, clinical, and trustworthy' },
    { id: 'friendly', label: 'Friendly', desc: 'Warm, approachable, and community-focused' },
    { id: 'luxury', label: 'Luxury', desc: 'Elegant, high-end, and exclusive' },
    { id: 'trendy', label: 'Trendy', desc: 'Fashion-forward, bold, and modern' },
    { id: 'minimalist', label: 'Minimalist', desc: 'Clean, simple, and direct' },
  ]

  const audiences = [
    { id: 'general', label: 'General Public', desc: 'Everyone in your local area' },
    { id: 'families', label: 'Families', desc: 'Parents and children' },
    { id: 'seniors', label: 'Seniors', desc: 'Focus on eye health and aging vision' },
    { id: 'fashion', label: 'Fashionistas', desc: 'Focus on style and trends' },
    { id: 'professionals', label: 'Professionals', desc: 'Focus on blue light and workspace vision' },
  ]

  const steps = [
    {
      title: 'Shop Details',
      description: 'Basic information about your business',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shop Name</label>
            <input
              type="text"
              value={profile.shopName}
              onChange={(e) => setProfile({ ...profile, shopName: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
              placeholder="e.g., Crystal Vision Boutique"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
              placeholder="City, State"
            />
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-bold text-slate-800">Do you offer eye exams?</label>
                <p className="text-xs text-slate-500">Critical for AI content generation logic</p>
              </div>
              <button
                type="button"
                onClick={() => setProfile({ ...profile, hasExams: !profile.hasExams })}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  profile.hasExams ? 'bg-primary-600' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    profile.hasExams ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Shop Type</label>
              <select
                value={profile.shopType}
                onChange={(e) => setProfile({ ...profile, shopType: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="independent">Independent</option>
                <option value="boutique">Boutique</option>
                <option value="mobile">Mobile</option>
                <option value="clinic">Clinic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Locations</label>
              <select
                value={profile.locations}
                onChange={(e) => setProfile({ ...profile, locations: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3+">3+</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <div className="flex gap-2">
              {['budget', 'mid-range', 'luxury'].map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setProfile({ ...profile, priceRange: range })}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg border capitalize transition-all ${
                    profile.priceRange === range
                      ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-sm'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Services',
      description: 'Other services you offer to your patients',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2">
            {servicesList.map((service) => (
              <label
                key={service.id}
                className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${
                  profile.services.includes(service.id)
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.services.includes(service.id)}
                  onChange={() => {
                    const next = profile.services.includes(service.id)
                      ? profile.services.filter(s => s !== service.id)
                      : [...profile.services, service.id]
                    setProfile({ ...profile, services: next })
                  }}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="ml-3 text-sm font-medium text-gray-700">{service.label}</span>
              </label>
            ))}
          </div>
        </div>
      )
    },
    {
      title: 'Brand Identity',
      description: 'Define your voice and audience',
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Brand Voice</label>
            <div className="space-y-2">
              {voices.map((voice) => (
                <label
                  key={voice.id}
                  className={`flex items-start p-3 rounded-lg border cursor-pointer transition-all ${
                    profile.brandVoice === voice.id
                      ? 'bg-primary-50 border-primary-500'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="voice"
                    checked={profile.brandVoice === voice.id}
                    onChange={() => setProfile({ ...profile, brandVoice: voice.id })}
                    className="mt-1 w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                  />
                  <div className="ml-3">
                    <span className="block text-sm font-medium text-gray-900">{voice.label}</span>
                    <span className="block text-xs text-gray-500">{voice.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Target Audience</label>
            <select
              value={profile.targetAudience}
              onChange={(e) => setProfile({ ...profile, targetAudience: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
            >
              {audiences.map(aud => (
                <option key={aud.id} value={aud.id}>{aud.label}</option>
              ))}
            </select>
          </div>
        </div>
      )
    },
    {
      title: 'Platforms & Specialties',
      description: 'Where to post and what to highlight',
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Platforms</label>
            <div className="flex flex-wrap gap-2">
              {platforms.map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    const next = profile.socialPlatforms.includes(p)
                      ? profile.socialPlatforms.filter(x => x !== p)
                      : [...profile.socialPlatforms, p]
                    setProfile({ ...profile, socialPlatforms: next })
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    profile.socialPlatforms.includes(p)
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Niche Specialties</label>
            <div className="grid grid-cols-2 gap-2">
              {specialtiesList.map(s => (
                <label key={s} className="flex items-center text-xs text-gray-600">
                  <input
                    type="checkbox"
                    checked={profile.specialties.includes(s)}
                    onChange={() => {
                      const next = profile.specialties.includes(s)
                        ? profile.specialties.filter(x => x !== s)
                        : [...profile.specialties, s]
                      setProfile({ ...profile, specialties: next })
                    }}
                    className="mr-2 h-3 w-3 text-primary-600 border-gray-300 rounded"
                  />
                  {s}
                </label>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Content Plan',
      description: 'Your posting preferences',
      content: (
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Posting Frequency</label>
          <div className="space-y-2">
            {[
              { id: 'daily', label: 'Daily', desc: 'High growth, 7 posts/week' },
              { id: 'weekly', label: 'Active', desc: 'Consistent, 3-4 posts/week' },
              { id: 'minimal', label: 'Minimal', desc: 'Maintenance, 1-2 posts/week' },
            ].map((freq) => (
              <label
                key={freq.id}
                className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all ${
                  profile.contentFrequency === freq.id
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="frequency"
                  checked={profile.contentFrequency === freq.id}
                  onChange={() => setProfile({ ...profile, contentFrequency: freq.id })}
                  className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                />
                <div className="ml-3">
                  <span className="block text-sm font-bold text-gray-900">{freq.label}</span>
                  <span className="block text-xs text-gray-500">{freq.desc}</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      ),
    },
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    } else {
      console.log('Profile submitted:', profile)
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo or Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-600 text-white font-bold text-2xl mb-4 shadow-lg">
            O
          </div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Configure Your Studio</h2>
          <p className="text-slate-500 text-sm mt-1">Help us tailor your AI content engine</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 px-2">
          <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span>Step {step + 1} of {steps.length}</span>
            <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-500 transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-1">{steps[step].title}</h3>
            <p className="text-slate-500 text-sm mb-6">{steps[step].description}</p>
            
            <div className="min-h-[300px]">
              {steps[step].content}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={step === 0}
              className={`text-sm font-bold transition-all ${
                step === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-primary-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary-200 hover:bg-primary-700 hover:-translate-y-0.5 transition-all active:translate-y-0"
            >
              {step === steps.length - 1 ? 'Finish Setup' : 'Continue'}
            </button>
          </div>
        </div>
        
        {/* Support Link */}
        <p className="text-center mt-8 text-xs text-slate-400">
          Need help? <a href="#" className="text-primary-600 font-bold hover:underline">Contact our support team</a>
        </p>
      </div>
    </div>
  )
}
