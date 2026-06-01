import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ContentGeneratorUI from '../components/ContentGeneratorUI'
import CalendarUI from '../components/CalendarUI'
import CampaignGeneratorUI from '../components/CampaignGeneratorUI'
import SavedLibraryUI from '../components/SavedLibraryUI'
import AdminDashboardUI from '../components/AdminDashboardUI'
import AnalyticsDashboard from '../components/AnalyticsDashboard'
import { analytics } from '../lib/analytics'

const quickActions = [
  { id: 'generator', label: 'New Post', description: 'Generate a social media post', color: 'bg-primary-500' },
  { id: 'calendar', label: 'Content Calendar', description: 'View your 30-day plan', color: 'bg-accent-500' },
  { id: 'campaigns', label: 'Campaign', description: 'Create a new campaign', color: 'bg-green-500' },
  { id: 'library', label: 'Saved Library', description: 'Your content collection', color: 'bg-purple-500' },
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [isAdmin, setIsAdmin] = useState(true) // Set to true for development/review. In production, this comes from auth metadata.

  const adminQuickActions = isAdmin ? [
    { id: 'admin', label: 'Admin Panel', description: 'System health & prompts', color: 'bg-slate-800' }
  ] : []

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    )},
    { id: 'generator', label: 'Content Generator', icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    )},
    { id: 'calendar', label: '30-Day Calendar', icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )},
    { id: 'campaigns', label: 'Campaigns', icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    )},
    { id: 'library', label: 'Saved Library', icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    )},
    ...(isAdmin ? [
      { id: 'admin', label: 'Admin Panel', icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )},
      { id: 'analytics', label: 'Analytics', icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )},
    ] : []),
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div className="mb-8">
              <h1 className="text-2xl font-display font-bold text-gray-900 uppercase tracking-tight">Studio Overview</h1>
              <p className="text-gray-600">Welcome back! Here's your content performance.</p>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Posts Generated', value: '24', change: '+12%' },
                { label: 'Calendar Days', value: '30', change: 'Ready' },
                { label: 'Active Campaigns', value: '3', change: '+1' },
                { label: 'Locations', value: '1', change: 'Starter' },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-3xl font-display font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...quickActions, ...adminQuickActions].map((action, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(action.id)}
                    className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-100/50 transition-all text-left group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center text-white mb-4 shadow-lg shadow-gray-200 group-hover:scale-110 transition-transform`}>
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{action.label}</h3>
                    <p className="text-xs text-gray-500">{action.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Recent Activity</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { action: 'Created post: "New Spring Collection Arrives!"', time: '2 hours ago', type: 'post' },
                  { action: 'Generated 7-day content calendar', time: '1 day ago', type: 'calendar' },
                  { action: 'Started campaign: "Eye Health Week 2025"', time: '3 days ago', type: 'campaign' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                      <p className="text-sm font-medium text-gray-700">{item.action}</p>
                    </div>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Onboarding Tip */}
            <div className="p-6 rounded-2xl bg-indigo-900 text-white shadow-xl shadow-indigo-200 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold mb-1">Personalize your content engine</h3>
                <p className="text-indigo-200 text-sm">Update your business details to get "insider" quality posts tailored to your boutique.</p>
              </div>
              <Link to="/onboarding" className="px-6 py-2 bg-white text-indigo-900 rounded-full font-bold text-sm hover:bg-indigo-50 transition-colors whitespace-nowrap">
                Complete Profile
              </Link>
            </div>
          </div>
        )
      case 'generator':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900">Content Generator</h1>
              <p className="text-gray-600">Create targeted social posts, scripts, and headlines in seconds.</p>
            </div>
            <ContentGeneratorUI />
          </div>
        )
      case 'calendar':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900">30-Day Content Calendar</h1>
              <p className="text-gray-600">Automate your entire month's strategy with industry-specific content.</p>
            </div>
            <CalendarUI />
          </div>
        )
      case 'campaigns':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900">Campaign Generator</h1>
              <p className="text-gray-600">Launch a multi-post marketing blitz for sales, health awareness, or new arrivals.</p>
            </div>
            <CampaignGeneratorUI />
          </div>
        )
      case 'library':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900">Content Library</h1>
              <p className="text-gray-600">Access and manage your previously generated "insider" quality content.</p>
            </div>
            <SavedLibraryUI />
          </div>
        )
      case 'admin':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900 text-primary-950">System Administration</h1>
              <p className="text-gray-600">Manage global prompt templates, monitor KPIs, and system health.</p>
            </div>
            <AdminDashboardUI />
          </div>
        )
      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-2xl font-display font-bold text-gray-900">Growth Analytics</h1>
              <p className="text-gray-600">Track your conversion funnel, user engagement, and key growth metrics.</p>
            </div>
            <AnalyticsDashboard />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-16 h-[calc(100vh-64px)]">
        <div className="p-6 flex-grow overflow-y-auto">
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-100'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Your Plan</p>
            <p className="text-sm font-bold text-gray-900">Starter Tier</p>
            <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
              <div className="bg-primary-500 h-1.5 rounded-full w-3/4" />
            </div>
            <p className="text-[10px] text-gray-500 mt-2">18/25 posts used</p>
            <button className="w-full mt-3 py-2 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-black transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}
