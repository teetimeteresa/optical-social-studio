import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The ground rules for using the Optical Social Studio platform.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-primary max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8 italic">Last Updated: June 1, 2026</p>
          
          <p>
            By accessing Optical Social Studio, you agree to follow these terms. If you don’t agree, please stick to your old "See the world clearly" flyers and don't use our platform.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.1 Description of Service</h2>
          <p>
            Optical Social Studio provides AI-generated marketing content specifically for independent optical shops. This includes social media captions, video scripts, and content calendars.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.2 User Accounts and Subscriptions</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Eligibility:</strong> You must be a representative of an optical business.</li>
            <li><strong>Subscription Tiers:</strong> We offer Starter, Pro, and Agency tiers. Features are locked based on your chosen plan.</li>
            <li><strong>Accuracy:</strong> You are responsible for ensuring the technical accuracy of any content you post (e.g., verifying that your "Lab Hack" posts align with your specific equipment).</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.3 Billing, Fees, and Refunds</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Subscription Cycles:</strong> Monthly or annual billing via Stripe.</li>
            <li><strong>Refunds:</strong> We offer a 7-day free trial to ensure you love our "Insider" voice. Beyond the trial, refunds are handled on a case-by-case basis but are generally not provided for partially used months.</li>
            <li><strong>Cancellations:</strong> You can cancel anytime through your dashboard.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.4 Use of AI-Generated Content</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Ownership:</strong> Once generated, the specific captions and scripts are yours to use for your business marketing.</li>
            <li><strong>OSS Proprietary Logic:</strong> The underlying prompt templates, logic engines, and "Insider" persona remain the intellectual property of Optical Social Studio. You may not attempt to reverse-engineer or "scrape" our prompt library.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.5 Prohibited Uses</h2>
          <p>You may not use our service to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Generate misleading medical advice.</li>
            <li>Spam communities with low-quality content.</li>
            <li>Impersonate other optical boutiques.</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.6 Limitation of Liability</h2>
          <p>
            Optical Social Studio is a marketing assistant, not a legal or medical consultant. We are not liable for any outcomes resulting from the use of our generated content, including but not limited to patient dissatisfaction or social media platform bans.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.7 Governing Law</h2>
          <p>
            These terms are governed by the laws of your jurisdiction.
          </p>

          <h2 className="text-2xl font-display font-bold text-gray-900 mt-10 mb-4">2.8 Contact Us</h2>
          <p>
            For support or questions regarding these terms: <a href="mailto:support@opticalsocialstudio.com" className="text-primary-600 underline">support@opticalsocialstudio.com</a>.
          </p>
        </div>
      </main>
    </div>
  )
}
