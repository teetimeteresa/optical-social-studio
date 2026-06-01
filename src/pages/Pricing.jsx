import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import { PLANS, createCheckoutSession } from '../lib/stripe.js'
import { analytics } from '../lib/analytics'

export default function Pricing() {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const { planTier, subscription } = useSubscription()

  useEffect(() => {
    analytics.pricingPageViewed()
  }, [])
  const [loading, setLoading] = useState(null) // planId being loaded
  const [error, setError] = useState('')

  const handleSelectPlan = async (planId) => {
    setLoading(planId)
    setError('')

    if (!isAuthenticated) {
      navigate('/signup')
      return
    }

    // If already on this plan, go to dashboard
    if (planTier === planId) {
      navigate('/dashboard')
      return
    }

    analytics.checkoutInitiated({ planId, price: PLANS[planId]?.monthlyPrice })
    const { url, error: stripeError } = await createCheckoutSession(
      planId,
      user?.id,
      user?.email
    )

    if (stripeError) {
      setError(stripeError.message)
      setLoading(null)
    }
    // If url is returned, redirect happens automatically
  }

  const planList = Object.values(PLANS)

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start with a free trial. No credit card required. Upgrade when you're ready for more.
          </p>
        </div>

        {/* Error display */}
        {error && (
          <div className="max-w-lg mx-auto mb-8 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {/* Existing plan badge */}
        {isAuthenticated && subscription?.status === 'trialing' && (
          <div className="max-w-lg mx-auto mb-8 p-4 rounded-lg bg-primary-50 border border-primary-200 text-primary-700 text-sm text-center">
            You're currently on a <strong>Free Trial</strong>. No credit card required until your trial ends.
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {planList.map((plan) => {
            const isCurrentPlan = isAuthenticated && planTier === plan.id
            const isLoading = loading === plan.id

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-8 border-2 transition-all flex flex-col ${
                  plan.popular
                    ? 'border-primary-500 bg-white shadow-xl scale-105 relative'
                    : 'border-gray-200 bg-white hover:border-primary-200'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl font-bold text-gray-900">${plan.monthlyPrice}</span>
                  <span className="text-gray-500 ml-1">/month</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                {isCurrentPlan ? (
                  <button
                    disabled
                    className="block w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-400 cursor-not-allowed text-center"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    disabled={isLoading}
                    className={`block w-full py-3 rounded-lg font-semibold transition-colors text-center disabled:opacity-50 disabled:cursor-not-allowed ${
                      plan.popular
                        ? 'bg-primary-500 text-white hover:bg-primary-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Processing...
                      </span>
                    ) : plan.id === 'starter' ? (
                      'Start Free Trial'
                    ) : (
                      `Upgrade to ${plan.name}`
                    )}
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Enterprise note */}
        <div className="text-center mt-12 p-8 bg-white rounded-2xl border border-gray-200 max-w-2xl mx-auto">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">Need a custom plan?</h3>
          <p className="text-gray-600 text-sm">
            We offer custom pricing for large optical groups and enterprise needs.{' '}
            <a href="mailto:sales@opticalsocialstudio.com" className="text-primary-600 hover:text-primary-700 font-semibold">
              Contact our sales team
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}