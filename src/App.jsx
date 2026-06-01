import React from 'react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md shadow-indigo-100">
            <span className="text-white font-bold text-xl leading-none">O</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">Optical Social Studio</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#benefits" className="hover:text-indigo-600 transition-colors">Benefits</a>
          <a href="#categories" className="hover:text-indigo-600 transition-colors">Categories</a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-100">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative px-6 pt-16 pb-24 md:px-12 md:pt-24 md:pb-32 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Built for Independent Opticians
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1] font-display">
            Social media content for optical shops that <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8 font-sans">don’t have time</span> to think of what to post
          </h1>
          <p className="text-lg md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            The niche AI assistant that generates "insider" quality posts, video scripts, and campaigns. Avoid generic AI cliches and keep your boutique's voice authentic.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0">
              Start Your Free Trial
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all hover:border-slate-300">
              See Live Examples
            </button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="font-bold text-slate-400 text-sm tracking-widest uppercase text-center">Trusted by Independent Boutiques Nationwide</span>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -z-10"></div>
      </header>

      {/* Categories Section (The "Insider" Proof) */}
      <section id="categories" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">Expertise in every category.</h2>
              <p className="text-lg text-slate-600">Our AI is trained on optical industry best practices, clinical nuances, and high-end frame styling—not just generic marketing fluff.</p>
            </div>
            <div className="pb-2">
              <a href="#" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                View all 25+ categories <span>→</span>
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Frame Styling Tips", desc: "Expert advice on matching frame shapes to face types and skin tones.", icon: "👓" },
              { title: "Lens Technology", desc: "Explaining blue light, photochromic, and high-index lenses in plain English.", icon: "🔬" },
              { title: "Eye Health Awareness", desc: "Professional reminders for exams, dry eye tips, and myopia management.", icon: "👁️" },
              { title: "Boutique Showcases", desc: "High-end narrative scripts for showing off your newest independent collections.", icon: "✨" },
              { title: "Trunk Show Promos", desc: "Urgency-driven posts for brand events and limited-time frame arrivals.", icon: "📅" },
              { title: "Behind the Bench", desc: "Spotlighting the craftsmanship of lens fitting and frame adjustments.", icon: "🛠️" }
            ].map((cat, i) => (
              <div key={i} className="group p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50/50 transition-all cursor-default">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform origin-left">{cat.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{cat.title}</h3>
                <p className="text-slate-600 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-slate-900 text-white px-6 md:px-12 rounded-[3rem] mx-4 md:mx-8 mb-24 overflow-hidden relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight font-display">Stop using "Marketing Speak." <br/><span className="text-indigo-400 font-sans">Speak Optician.</span></h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/30">✓</div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">No More Cliches</h4>
                    <p className="text-slate-400 italic">"Seeing is believing" and "Eye-deal frames" are banned by default.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/30">✓</div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Customized for You</h4>
                    <p className="text-slate-400">Does your shop do exams? Our AI knows. High-end boutique or family clinic? It adapts.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 border border-indigo-500/30">✓</div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Omnichannel Ready</h4>
                    <p className="text-slate-400">One click generates Instagram captions, Facebook updates, and even TikTok/Reel scripts.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl rotate-2">
              <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-xs text-slate-500 font-mono ml-2">Content Generator v1.0</span>
              </div>
              <div className="space-y-4 font-mono text-sm">
                <p className="text-indigo-400 tracking-tighter">// AI Output Example</p>
                <div className="bg-slate-900 p-4 rounded-xl text-slate-300 leading-relaxed border border-slate-700">
                  "Most people think picking frames is about the face shape, but the bridge fit is where the magic (or the misery) happens. A poorly seated bridge leads to 'frame-creep' all day long. Here’s why we obsess over the DBL measurement..."
                </div>
                <p className="text-green-400 text-xs uppercase font-bold tracking-widest mt-4">✓ Professional Tone Detected</p>
                <p className="text-green-400 text-xs uppercase font-bold tracking-widest">✓ No Puns Found</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2"></div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 font-display">Built for every shop size.</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Start for free, upgrade as you grow. No hidden fees or contracts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {/* Starter */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 flex flex-col hover:border-slate-300 transition-all">
              <h3 className="text-xl font-bold mb-2">Starter</h3>
              <p className="text-slate-500 text-sm mb-8">For solo opticians and new shops.</p>
              <div className="text-5xl font-extrabold mb-8">$19<span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-5 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> Basic generation
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> 1 Location
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> Unlimited drafts
                </li>
              </ul>
              <button className="w-full py-4 border-2 border-slate-200 text-slate-800 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Get Started
              </button>
            </div>

            {/* Pro */}
            <div className="bg-white border-4 border-indigo-600 rounded-[2.5rem] p-10 flex flex-col relative shadow-2xl shadow-indigo-100 scale-105 z-20">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                Recommended
              </div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-slate-500 text-sm mb-8">For busy boutique owners.</p>
              <div className="text-5xl font-extrabold mb-8 text-indigo-600">$39<span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-5 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-slate-700 font-bold">
                  <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">✓</span> 30-Day Calendars
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-bold">
                  <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">✓</span> Video Script Generator
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-bold">
                  <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">✓</span> Campaign Generator
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-bold">
                  <span className="w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">✓</span> Premium Analytics
                </li>
              </ul>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200">
                Go Pro Now
              </button>
            </div>

            {/* Agency */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-10 flex flex-col hover:border-slate-300 transition-all">
              <h3 className="text-xl font-bold mb-2">Agency</h3>
              <p className="text-slate-500 text-sm mb-8">For multi-location groups.</p>
              <div className="text-5xl font-extrabold mb-8">$79<span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-5 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> Multi-location (5+)
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> Team access
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs">✓</span> API access
                </li>
              </ul>
              <button className="w-full py-4 border-2 border-slate-200 text-slate-800 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100 px-6 md:px-12 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center shadow-md shadow-indigo-100">
                  <span className="text-white font-bold text-lg leading-none">O</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-800">Optical Social Studio</span>
              </div>
              <p className="text-slate-500 leading-relaxed">Helping independent opticians maintain a world-class digital presence without the agency overhead.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-24">
              <div>
                <h5 className="font-bold text-slate-900 mb-6">Product</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Categories</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-slate-900 mb-6">Support</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a></li>
                </ul>
              </div>
              <div className="hidden sm:block">
                <h5 className="font-bold text-slate-900 mb-6">Company</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-slate-400">
              © 2024 Optical Social Studio. All rights reserved.
            </div>
            <div className="flex gap-6">
              {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-slate-200 rounded-md"></div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
