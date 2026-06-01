import { Link } from 'react-router-dom'

export default function MediaKit() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">Media Kit</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to share the story of Optical Social Studio.
          </p>
          <div className="mt-8">
            <a 
              href="#" 
              className="inline-flex items-center px-6 py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              onClick={(e) => { e.preventDefault(); alert('Download link would be: /downloads/oss-media-kit-2026.zip'); }}
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Full Assets (.ZIP)
            </a>
            <p className="mt-2 text-sm text-gray-500">Includes high-res logos, product screenshots, and team photos.</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Industry Launch Announcement */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-display font-bold text-gray-900">Press Release</h2>
            <button 
              className="text-primary-600 text-sm font-semibold hover:text-primary-700 underline"
              onClick={() => { navigator.clipboard.writeText(pressReleaseText); alert('Copied to clipboard!'); }}
            >
              Copy Text
            </button>
          </div>
          <div className="prose prose-primary max-w-none text-gray-700 bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm">
            <p className="font-bold text-gray-900">FOR IMMEDIATE RELEASE</p>
            <h3 className="text-xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              New AI Marketing Assistant "Optical Social Studio" Launches to Help Independent Opticians Compete with Big-Box Giants
            </h3>
            <p>
              <strong>[CITY, State] — June 1, 2026</strong> — Optical Social Studio (OSS), a niche AI-driven marketing platform built specifically for the independent optical industry, officially announced its launch today. Designed by optical industry veterans, OSS aims to bridge the marketing gap between small, local boutiques and massive online and big-box retailers.
            </p>
            <p>
              Unlike generic AI content tools, Optical Social Studio uses a proprietary "Insider" engine that avoids standard marketing clichés. The tool generates high-quality social media posts, video scripts, and 30-day automated content calendars using authentic industry language—terms like "digital surfacing," "bridge fit," and "pantoscopic tilt"—that resonates with savvy eyewear consumers.
            </p>
            <p className="italic border-l-4 border-primary-200 pl-4 my-6">
              "Independent opticians have a technical expertise and styling soul that big-box stores simply can't replicate," said the lead content architect at OSS. "But shop owners are too busy behind the dispensing table to spend hours crafting the perfect Instagram caption. We built OSS to be the marketing assistant that actually knows what a lens blank is."
            </p>
            <p>Key features of the platform include:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>The 'Insider' Persona:</strong> Content that sounds like it was written by a master optician.</li>
              <li><strong>30-Day Automated Calendar:</strong> A balanced mix of style, tech, humor, and community trust.</li>
              <li><strong>Campaign Generator:</strong> Multi-platform narrative arcs for Sunglasses Sales, Back-to-School, and Year-End FSA pushes.</li>
              <li><strong>Exams vs. No-Exams Logic:</strong> Tailored content strategy for every business model.</li>
            </ul>
            <p className="mt-6">
              To celebrate the launch, OSS is offering a <strong>7-Day Optical Marketing Blitz</strong>—a free resource for any independent shop looking to sharpen their digital presence. 
            </p>
            <p>
              For more information or to start a free trial, visit <Link to="/" className="text-primary-600 underline">www.opticalsocialstudio.com</Link>.
            </p>
          </div>
        </section>

        {/* About Us */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">About the Team</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Optical Social Studio wasn't built in a Silicon Valley garage—it was built in the back of a boutique optical lab. 
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our founders are licensed opticians, former frame reps, and independent shop owners who realized that the "AI revolution" was leaving small businesses behind with generic, "cringe" content that ignored the technical soul of the craft.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We combined decades of optical expertise with advanced prompt engineering to create a tool that knows the difference between a temple-bend and a bridge-alignment, ensuring your shop always maintains its professional authority.
            </p>
          </div>
          <div className="bg-accent-50 p-8 rounded-2xl border border-accent-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Facts</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-3 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-sm text-gray-700"><strong>Founded:</strong> 2026</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-3 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-sm text-gray-700"><strong>Focus:</strong> Independent Optical Shops</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-3 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-sm text-gray-700"><strong>Mission:</strong> Helping independents compete through expert marketing.</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-3 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-sm text-gray-700"><strong>HQ:</strong> Optical Lab (Virtual)</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-gray-900 rounded-3xl p-10 md:p-16 text-white text-center">
          <h2 className="text-3xl font-display font-bold mb-6">Media Inquiries</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            For interviews, additional quotes, or high-resolution custom assets, please reach out to our media relations team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <p className="text-primary-400 text-xs font-bold uppercase tracking-widest mb-2">Email</p>
              <p className="text-lg font-medium">press@opticalsocialstudio.com</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
              <p className="text-accent-400 text-xs font-bold uppercase tracking-widest mb-2">Social</p>
              <p className="text-lg font-medium">@OpticalSocialStudio</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

const pressReleaseText = `FOR IMMEDIATE RELEASE

New AI Marketing Assistant "Optical Social Studio" Launches to Help Independent Opticians Compete with Big-Box Giants

[CITY, State] — June 1, 2026 — Optical Social Studio (OSS), a niche AI-driven marketing platform built specifically for the independent optical industry, officially announced its launch today. Designed by optical industry veterans, OSS aims to bridge the marketing gap between small, local boutiques and massive online and big-box retailers.

Unlike generic AI content tools, Optical Social Studio uses a proprietary "Insider" engine that avoids standard marketing clichés. The tool generates high-quality social media posts, video scripts, and 30-day automated content calendars using authentic industry language—terms like "digital surfacing," "bridge fit," and "pantoscopic tilt"—that resonates with savvy eyewear consumers.

"Independent opticians have a technical expertise and styling soul that big-box stores simply can't replicate," said the lead content architect at OSS. "But shop owners are too busy behind the dispensing table to spend hours crafting the perfect Instagram caption. We built OSS to be the marketing assistant that actually knows what a lens blank is."

Key features of the platform include:
* The 'Insider' Persona: Content that sounds like it was written by a master optician.
* 30-Day Automated Calendar: A balanced mix of style, tech, humor, and community trust.
* Campaign Generator: Multi-platform narrative arcs for Sunglasses Sales, Back-to-School, and Year-End FSA pushes.
* Exams vs. No-Exams Logic: Tailored content strategy for every business model.

To celebrate the launch, OSS is offering a 7-Day Optical Marketing Blitz—a free resource for any independent shop looking to sharpen their digital presence. 

For more information or to start a free trial, visit www.opticalsocialstudio.com.`;
