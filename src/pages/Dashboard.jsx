import { Link } from 'react-router-dom'

const quickActions = [
  { label: 'New Post', description: 'Generate a social media post', color: 'bg-primary-500' },
  { label: 'Content Calendar', description: 'View your 30-day plan', color: 'bg-accent-500' },
  { label: 'Campaign', description: 'Create a new campaign', color: 'bg-green-500' },
  { label: 'Video Script', description: 'Draft a video script', color: 'bg-purple-500' },
]

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your content overview.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Posts Generated', value: '24', change: '+12%' },
          { label: 'Calendar Days', value: '30', change: 'Ready' },
          { label: 'Active Campaigns', value: '3', change: '+1' },
          { label: 'Locations', value: '1', change: 'Starter' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-green-600">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <button
              key={i}
              className="p-6 rounded-xl bg-white border border-gray-200 hover:border-primary-200 hover:shadow-md transition-all text-left"
            >
              <div className={`w-3 h-3 rounded-full ${action.color} mb-3`} />
              <h3 className="font-semibold text-gray-900 mb-1">{action.label}</h3>
              <p className="text-sm text-gray-500">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { action: 'Created post: "New Spring Collection Arrives!"', time: '2 hours ago' },
            { action: 'Generated 7-day content calendar', time: '1 day ago' },
            { action: 'Started campaign: "Eye Health Week 2025"', time: '3 days ago' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <p className="text-sm text-gray-700">{item.action}</p>
              <span className="text-xs text-gray-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Onboarding prompt */}
      <div className="mt-8 p-4 rounded-xl bg-primary-50 border border-primary-200">
        <p className="text-sm text-primary-800">
          <strong>Tip:</strong> Complete your{' '}
          <Link to="/onboarding" className="underline font-semibold">business profile</Link> to get personalized content suggestions.
        </p>
      </div>
    </div>
  )
}