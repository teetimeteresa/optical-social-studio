import { Link } from 'react-router-dom'
import samples from '../data/marketing-samples.json'
import { PLANS } from '../lib/stripe'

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

export default function Home() {
  const planList = Object.values(PLANS)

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
              The AI marketing assistant built specifically for independent optical shops. Generate technical, high-converting posts, 
              video scripts, and campaigns — without the overhead of a generic marketing agency.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary text-lg px-8 py-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200">
                Start Your Free Trial
              </Link>
              <a href="#samples" className="btn-secondary text-lg px-8 py-4">
                See Samples
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required. Limited free generations to get started.</p>
          </div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0 h-16 bg-white" style={{ clipPath: 'ellipse(70% 100% at 50% 100%)' }} />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Built for Optical Professionals</h2>
            <p className="section-subheading mx-auto">
              We understand the optical industry — from frame fittings to eye health awareness campaigns.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 bg-white group">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Sample Section */}
      <section className="py-20 bg-accent-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">See the "Insider" Difference</h2>
            <p className="section-subheading mx-auto">
              No more generic "See the world clearly" cliches. We use optician-speak that builds trust with your patients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {samples.slice(0, 3).map((sample) => (
              <div key={sample.id} className="bg-white rounded-2xl shadow-xl shadow-accent-200/20 border border-accent-100 flex flex-col overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
                <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">OS</div>
                  <div className="text-[11px] font-bold text-gray-700">Your Optical Shop</div>
                </div>
                <div className="p-6 flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent-600 bg-accent-50 px-2.5 py-1 rounded-md">
                      {sample.category}
                    </span>
                    <span className="text-[10px] text-gray-400 italic">{sample.tone}</span>
                  </div>
                  <p className="text-gray-800 text-[13px] leading-relaxed mb-6 font-medium italic">"{sample.caption}"</p>
                </div>
                <div className="px-6 py-4 bg-primary-50/10 border-t border-primary-50">
                  <div className="flex flex-wrap gap-2">
                    {sample.insider_elements.map((el, idx) => (
                      <span key={idx} className="text-[9px] font-bold bg-white text-primary-700 px-2 py-1 rounded-full border border-primary-100 shadow-sm">
                        {el}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/signup" className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              Want more? Start a free trial to see all 30+ categories
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Price vs. Value Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">High Quality Doesn't Have to Mean High Cost</h2>
              <p className="text-lg text-gray-600 mb-6">
                Hiring a niche marketing agency can cost upwards of <strong>$1,500/month</strong>. 
                Managing it yourself takes hours you don't have. OSS gives you agency-level quality for a fraction of the price.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  <span className="text-gray-700"><strong>Generic AI:</strong> Cringe-worthy, obvious bot-speak that turns patients off.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-red-600 flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  <span className="text-gray-700"><strong>Agencies:</strong> Slow, expensive, and often lack real optical expertise.</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0 mt-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-gray-700"><strong>Optical Social Studio:</strong> Insider expertise for less than the cost of a single frame case.</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
              </div>
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-end border-b border-gray-700 pb-4">
                  <span className="text-gray-400 font-medium">Monthly Agency Fee</span>
                  <span className="text-2xl font-bold text-red-400">$1,500+</span>
                </div>
                <div className="flex justify-between items-end border-b border-gray-700 pb-4">
                  <span className="text-gray-400 font-medium">OSS Pro Plan</span>
                  <span className="text-2xl font-bold text-green-400">$39</span>
                </div>
                <div className="pt-4">
                  <div className="text-gray-400 mb-1 font-medium">Your Monthly Savings</div>
                  <div className="text-6xl font-bold text-white tracking-tight">$1,461</div>
                  <p className="text-gray-500 mt-2 text-sm italic">That's over $17,000 saved per year.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading mb-4">Simple, Transparent Pricing</h2>
            <p className="section-subheading mx-auto">
              Start with a free trial. No surprises, no hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
            {planList.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-[2rem] p-10 border-2 transition-all duration-300 flex flex-col bg-white ${
                  plan.popular
                    ? 'border-primary-500 shadow-2xl md:scale-105 relative z-10'
                    : 'border-gray-100 hover:border-primary-200 hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-[10px] font-black uppercase tracking-widest px-6 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-2 uppercase tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-5xl font-display font-black text-gray-900 tracking-tighter">${plan.monthlyPrice}</span>
                  <span className="text-gray-400 font-bold ml-2">/mo</span>
                </div>
                <p className="text-gray-600 text-sm mb-8 font-medium leading-relaxed">{plan.description}</p>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start text-sm text-gray-600 font-medium">
                      <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/signup"
                  className={`block text-center w-full py-4 rounded-2xl font-bold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-200/50 hover:shadow-xl'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold'
                  }`}
                >
                  {plan.id === 'agency' ? 'Contact Sales' : 'Start Free Trial'}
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
          <Link to="/signup" className="inline-flex items-center px-8 py-4 rounded-lg bg-white text-primary-700 font-bold text-lg hover:bg-primary-50 shadow-xl hover:shadow-2xl transition-all duration-200">
            Get Started Free
          </Link>
        </div>
      </section>
    </>
  )
}
