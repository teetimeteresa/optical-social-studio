import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            How we protect the data of our fellow optical professionals.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-primary max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8 italic">Last Updated: June 1, 2026</p>
          
          <p>
            Welcome to Optical Social Studio (“we,” “our,” or “us”). We are dedicated to protecting the privacy of our fellow optical professionals. This Privacy Policy explains how we collect, use, and safeguard your information when you use our AI-driven marketing platform.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.1 Information We Collect</h2>
          <p>
            We collect information that you provide directly to us when you sign up for a trial or subscription:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Business Profile Data:</strong> Shop name, location, whether you provide eye exams, and your preferred brand voice.</li>
            <li><strong>Contact Information:</strong> Name, email address, and phone number.</li>
            <li><strong>Payment Information:</strong> Processed securely through Stripe. We do not store your full credit card details on our servers.</li>
            <li><strong>User-Generated Context:</strong> Any specific brand names or custom details you provide to the AI content generator.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.2 How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Generate "Insider" Quality Content:</strong> Your business profile (e.g., "Exams vs. No Exams") is used to ensure the AI generates technically accurate and relevant social media posts.</li>
            <li><strong>Improve Our AI Engine:</strong> Anonymized data may be used to refine our prompt templates and ensure we maintain an authentic "Insider" voice.</li>
            <li><strong>Manage Subscriptions:</strong> Handling billing, renewals, and tier upgrades via Stripe.</li>
            <li><strong>Communicate with You:</strong> Sending "7-Day Marketing Blitz" tips and service updates.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.3 Data Sharing and Disclosure</h2>
          <p>We do not sell your data. We only share information with:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Service Providers:</strong> Such as Stripe for payment processing and our AI infrastructure partners (e.g., OpenAI/Google) to process content generation requests.</li>
            <li><strong>Legal Requirements:</strong> If required by law or to protect our rights.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.4 GDPR and CCPA Compliance</h2>
          <p>If you are a resident of the EEA or California, you have certain rights:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Access and Portability:</strong> You can request a copy of your data.</li>
            <li><strong>Deletion:</strong> You can request that we delete your personal information.</li>
            <li><strong>Opt-Out:</strong> You can opt-out of marketing communications at any time.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.5 Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your lab hacks and business secrets. However, no digital transmission is 100% secure.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">1.6 Contact Us</h2>
          <p>
            If you have questions about your privacy, email us at: <a href="mailto:legal@opticalsocialstudio.com" className="text-primary-600 underline">legal@opticalsocialstudio.com</a>.
          </p>
        </div>
      </main>
    </div>
  )
}
