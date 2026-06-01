import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Insider-Quality Content',
    description: 'Generate social media posts that actually sound like an optician, not a generic AI bot. No cheesy cliches — just authentic, professional content.',
    icon: (
      <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: '30-Day Content Calendar',
    description: 'Never wonder "what do I post today?" again. Get a full month of scheduled posts, campaigns, and video scripts tailored to your shop.',
    icon: (
      <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Campaign Generator',
    description: 'Whether it\'s National Eye Health Week, a new frame collection, or a seasonal sale — get ready-to-post campaigns in one click.',
    icon: (
      <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Multi-Location Ready',
    description: 'Manage content for multiple shop locations from one dashboard. Perfect for growing optical groups.',
    icon: (
      <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '$19',
    period: '/month',
    description: 'For solo opticians getting started with social media.',
    features: ['Content generation for single location', 'Social media post drafts', 'Basic content ideas', 'Email support'],
    cta: 'Start Free Trial',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$39',
    period: '/month',
    description: 'For shops serious about their social presence.',
    features: ['Everything in Starter', '30-day content calendars', 'Campaign Generator', 'Video script drafts', 'Priority support'],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Agency',
    price: '$79',
    period: '/month',
    description: 'For multi-location optical groups.',
    features: ['Everything in Pro', 'Multi-location management', 'High-volume generation', 'Dedicated account manager', 'API access'],
    cta: 'Contact Sales',
    featured: false,
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 leading-tight">
              Social Media That Actually
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500"> Sounds Like You</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              The AI marketing assistant built for independent optical shops. Generate insider-quality posts, 
              video scripts, and campaigns — without the overhead of an agency or the cringe of generic AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-accent text-lg px-8 py-4">
                Start Your Free Trial
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                Watch Demo
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required. Limited free generations to get started.</p>
          </div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-16 bg-white" style={{ clipPath: 'ellipse(70% 100% at 50% 100%)' }} />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Built for Optical Professionals</h2>
            <p className="section-subheading mx-auto">
              We understand the optical industry — from frame fittings to eye health awareness campaigns.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-6 rounded-xl border border-gray-200 hover:border-primary-200 hover:shadow-lg transition-all duration-200">
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Simple, Transparent Pricing</h2>
            <p className="section-subheading mx-auto">
              Start with a free trial. No surprises, no hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border-2 transition-all ${
                  plan.featured
                    ? 'border-primary-500 bg-white shadow-xl scale-105 relative'
                    : 'border-gray-200 bg-white hover:border-primary-200'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block text-center w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Ready to Transform Your Optical Shop's Social Media?
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Join independent optical shops already using Optical Social Studio to save time and grow their presence.
          </p>
          <Link to="/signup" className="inline-flex items-center px-8 py-4 rounded-lg bg-white text-primary-700 font-bold text-lg hover:bg-primary-50 transition-colors">
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  )
}