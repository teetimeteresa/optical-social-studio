import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({
    shopName: '',
    location: '',
    shopType: 'independent',
    locations: '1',
    socialPlatforms: [],
    specialties: [],
    contentFrequency: 'weekly',
  })

  const specialtiesList = [
    'Eyewear Frames', 'Contact Lenses', 'Pediatric Vision', 
    'Low Vision Aids', 'Sports Vision', 'Laser Consultations',
    'Blue Light Protection', 'Progressive Lenses', 'Designer Frames',
  ]

  const platforms = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'Twitter/X', 'YouTube']

  const steps = [
    {
      title: 'Shop Details',
      description: 'Tell us about your optical shop',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shop Name</label>
            <input
              type="text"
              value={profile.shopName}
              onChange={(e) => setProfile({ ...profile, shopName: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 outline-none"
              placeholder="e.g., Downtown Vision Center"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 outline-none"
              placeholder="City, State"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shop Type</label>
            <select
              value={profile.shopType}
              onChange={(e) => setProfile({ ...profile, shopType: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 outline-none"
            >
              <option value="independent">Independent Optical Shop</option>
              <option value="boutique">Eyewear Boutique</option>
              <option value="mobile">Mobile Optical Service</option>
              <option value="chain">Optical Chain</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Number of Locations</label>
            <select
              value={profile.locations}
              onChange={(e) => setProfile({ ...profile, locations: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-400 outline-none"
            >
              {[1, 2, 3, 4, 5, '6+'].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>
      ),
    },
    {
      title: 'Social Platforms',
      description: 'Where are you most active?',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Select the platforms you want content for:</p>
          <div className="grid grid-cols-2 gap-3">
            {platforms.map((platform) => (
              <label
                key={platform}
                className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                  profile.socialPlatforms.includes(platform)
                    ? 'border-primary-400 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.socialPlatforms.includes(platform)}
                  onChange={() => {
                    setProfile({
                      ...profile,
                      socialPlatforms: profile.socialPlatforms.includes(platform)
                        ? profile.socialPlatforms.filter((p) => p !== platform)
                        : [...profile.socialPlatforms, platform],
                    })
                  }}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border mr-3 flex items-center justify-center ${
                  profile.socialPlatforms.includes(platform) ? 'bg-primary-500 border-primary-500' : 'border-gray-300'
                }`}>
                  {profile.socialPlatforms.includes(platform) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-medium">{platform}</span>
              </label>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Specialties',
      description: 'What makes your shop unique?',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Select your areas of expertise (helps tailor content):</p>
          <div className="grid grid-cols-2 gap-3">
            {specialtiesList.map((specialty) => (
              <label
                key={specialty}
                className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${
                  profile.specialties.includes(specialty)
                    ? 'border-accent-400 bg-accent-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.specialties.includes(specialty)}
                  onChange={() => {
                    setProfile({
                      ...profile,
                      specialties: profile.specialties.includes(specialty)
                        ? profile.specialties.filter((s) => s !== specialty)
                        : [...profile.specialties, specialty],
                    })
                  }}
                  className="sr-only"
                />
                <span className="text-sm font-medium">{specialty}</span>
              </label>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Content Preferences',
      description: 'How often do you want to post?',
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Posting Frequency</label>
            <div className="space-y-3">
              {[
                { value: 'daily', label: 'Daily', desc: '1 post per day' },
                { value: 'weekly', label: 'Weekly', desc: '3-5 posts per week' },
                { value: 'biweekly', label: 'Bi-Weekly', desc: '2-3 posts per week' },
                { value: 'monthly', label: 'Monthly', desc: 'Weekly posts + campaigns' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                    profile.contentFrequency === opt.value
                      ? 'border-primary-400 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    value={opt.value}
                    checked={profile.contentFrequency === opt.value}
                    onChange={() => setProfile({ ...profile, contentFrequency: opt.value })}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                    profile.contentFrequency === opt.value ? 'border-primary-500' : 'border-gray-300'
                  }`}>
                    {profile.contentFrequency === opt.value && (
                      <div className="w-2 h-2 rounded-full bg-primary-500" />
                    )}
                  </div>
                  <div>
                    <span className="text-sm font-medium">{opt.label}</span>
                    <p className="text-xs text-gray-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      // TODO: Save profile to backend
      console.log('Profile submitted:', profile)
      navigate('/dashboard')
    }
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">
              Step {step + 1} of {steps.length}
            </span>
            <span className="text-sm text-gray-400">
              {Math.round(((step + 1) / steps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <h1 className="text-2xl font-display font-bold text-gray-900 mb-2">
            {steps[step].title}
          </h1>
          <p className="text-gray-600 mb-6">{steps[step].description}</p>

          {steps[step].content}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={handleBack}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                step === 0
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              disabled={step === 0}
            >
              Back
            </button>
            <button onClick={handleNext} className="btn-primary px-6 py-2 text-sm">
              {step === steps.length - 1 ? 'Complete Setup' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}