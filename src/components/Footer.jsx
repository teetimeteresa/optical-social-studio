import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-xs">OS</span>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Optical<span className="text-primary-400">Social</span>
              </span>
            </div>
            <p className="text-sm max-w-md">
              The AI marketing assistant built specifically for independent optical shops.
              Create insider-quality social media content in seconds, not hours.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/signup" className="hover:text-white transition-colors">Free Trial</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-default">Blog</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Contact</span></li>
              <li><Link to="/media" className="hover:text-white transition-colors">Media Kit</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          &copy; {new Date().getFullYear()} Optical Social Studio. All rights reserved.
        </div>
      </div>
    </footer>
  )
}