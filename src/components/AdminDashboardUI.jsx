import React, { useState, useEffect } from 'react'
import { CATEGORIES, TONES, SYSTEM_INSTRUCTION } from '../lib/generator/prompts'
import { generateContent } from '../lib/generator/contentGenerator'

export default function AdminDashboardUI() {
  const [activeView, setActiveView] = useState('kpis')
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0])
  const [templateDrafts, setTemplateDrafts] = useState({})
  
  // Sandbox State
  const [sandboxProfile, setSandboxProfile] = useState({
    exams_available: true,
    brand_voice: 'Luxury',
    business_type: 'Boutique'
  })
  const [sandboxResult, setSandboxResult] = useState(null)
  const [isTesting, setIsGenerating] = useState(false)

  const kpis = [
    { label: 'MRR', value: '$4,290', change: '+12.5%', detail: 'Monthly Recurring Revenue' },
    { label: 'Churn Rate', value: '2.4%', change: '-0.8%', detail: 'Monthly Cancellations' },
    { label: 'Gen Volume', value: '1,842', change: '+24%', detail: 'Total AI Generations' },
    { label: 'Conv. Rate', value: '18.2%', change: '+3.1%', detail: 'Trial to Paid Conversion' },
  ]

  const handleRunSandbox = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const result = generateContent({
        categoryId: selectedCategory.id,
        platform: 'Instagram',
        userProfile: sandboxProfile,
      })
      setSandboxResult(result)
      setIsGenerating(false)
    }, 1000)
  }

  const renderKPIs = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{kpi.label}</p>
            <h3 className="text-3xl font-display font-bold text-gray-900 mb-1">{kpi.value}</h3>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold ${kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {kpi.change}
              </span>
              <span className="text-[10px] text-gray-400">vs last month</span>
            </div>
            <p className="mt-4 text-xs text-gray-400 italic">{kpi.detail}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">Recent Signups</h3>
          <button className="text-xs font-bold text-primary-600 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-8 py-3 text-[10px] font-black text-gray-400 uppercase">Shop Name</th>
                <th className="px-8 py-3 text-[10px] font-black text-gray-400 uppercase">Plan</th>
                <th className="px-8 py-3 text-[10px] font-black text-gray-400 uppercase">Status</th>
                <th className="px-8 py-3 text-[10px] font-black text-gray-400 uppercase">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: 'Visionary Boutique', plan: 'Pro', status: 'Active', joined: '2 hours ago' },
                { name: 'Downtown Optical', plan: 'Starter', status: 'Trial', joined: '5 hours ago' },
                { name: 'Elite Eyewear', plan: 'Agency', status: 'Active', joined: '1 day ago' },
                { name: 'Family Specs', plan: 'Starter', status: 'Active', joined: '2 days ago' },
              ].map((shop, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-4 text-sm font-bold text-gray-900">{shop.name}</td>
                  <td className="px-8 py-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      shop.plan === 'Agency' ? 'bg-purple-50 text-purple-600' : 
                      shop.plan === 'Pro' ? 'bg-primary-50 text-primary-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {shop.plan}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                     <span className="flex items-center gap-1.5">
                       <span className={`w-1.5 h-1.5 rounded-full ${shop.status === 'Active' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                       <span className="text-sm text-gray-600">{shop.status}</span>
                     </span>
                  </td>
                  <td className="px-8 py-4 text-sm text-gray-400">{shop.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderPrompts = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Prompt Templates</h2>
            <p className="text-xs text-gray-500 mt-1">Manage the logic that drives the "Insider" voice.</p>
          </div>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-200">
            Create Template
          </button>
       </div>
       
       <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-1">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 px-2">Categories</h4>
            <div className="max-h-[600px] overflow-y-auto space-y-1 pr-2 custom-scrollbar">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory?.id === cat.id 
                    ? 'bg-primary-50 text-primary-700 shadow-sm' 
                    : 'text-gray-500 hover:bg-white hover:text-gray-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>
          
          <div className="lg:col-span-3 space-y-6">
             <div className="bg-indigo-950 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-center gap-2 mb-3">
                   <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                   <h4 className="text-sm font-bold uppercase tracking-widest text-indigo-200">System Instruction</h4>
                </div>
                <p className="text-xs leading-relaxed text-indigo-100 font-mono italic">
                  "{SYSTEM_INSTRUCTION}"
                </p>
             </div>

             {selectedCategory && (
               <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-black rounded uppercase tracking-widest">Category #{selectedCategory.id}</span>
                      <h4 className="text-lg font-bold text-gray-900">{selectedCategory.name}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-black rounded uppercase">Production</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Goal</label>
                    <p className="text-sm text-gray-600">{selectedCategory.goal}</p>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Template Logic</label>
                    <textarea 
                      className="w-full h-32 p-4 bg-white border border-slate-100 rounded-2xl text-xs font-mono text-gray-700 focus:ring-2 focus:ring-primary-500 outline-none"
                      defaultValue={selectedCategory.template}
                    />
                  </div>

                  <div className="pt-4 flex items-center gap-4">
                    <button className="px-6 py-2 bg-primary-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-primary-200">Save Draft</button>
                    <button className="px-6 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-50">Discard Changes</button>
                    <button className="ml-auto text-xs font-bold text-red-500 hover:text-red-700">Archive Category</button>
                  </div>
               </div>
             )}
          </div>
       </div>
    </div>
  )

  const renderSandbox = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
           <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="font-bold text-gray-900 uppercase tracking-tight">Test Configuration</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Target Profile</label>
                  <select 
                    value={sandboxProfile.brand_voice}
                    onChange={(e) => setSandboxProfile({...sandboxProfile, brand_voice: e.target.value})}
                    className="w-full px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold outline-none text-gray-900"
                  >
                    <option value="Luxury">Luxury Boutique</option>
                    <option value="Relatable">Fun / Relatable</option>
                    <option value="Clinical">Clinical / Expert</option>
                    <option value="Trendy">Bold / Trendy</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Category to Test</label>
                  <select 
                    value={selectedCategory.id}
                    onChange={(e) => setSelectedCategory(CATEGORIES.find(c => c.id === parseInt(e.target.value)))}
                    className="w-full px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold outline-none text-gray-900"
                  >
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <button 
                onClick={handleRunSandbox}
                disabled={isTesting}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
              >
                {isTesting ? 'Running AI...' : 'Run Sandbox Test'}
              </button>
           </div>

           <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <h4 className="text-xs font-bold text-amber-800 mb-1">Sandbox Mode</h4>
              <p className="text-[10px] text-amber-700 leading-relaxed">Testing here does not count towards system generation limits or affect production templates.</p>
           </div>
        </div>

        <div className="lg:col-span-2">
           {sandboxResult ? (
             <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[400px] flex flex-col">
                <div className="px-8 py-4 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                   <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Test Output</span>
                   <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase">{sandboxResult.tone}</span>
                </div>
                <div className="p-8 flex-grow">
                   <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-inner">
                      <p className="text-sm text-gray-700 font-sans leading-relaxed whitespace-pre-wrap">
                        {sandboxResult.text}
                      </p>
                   </div>
                </div>
                <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-100">
                   <p className="text-[10px] text-gray-400 italic">Prompt used: {sandboxResult.prompt.substring(0, 100)}...</p>
                </div>
             </div>
           ) : (
             <div className="bg-white rounded-3xl border-2 border-dashed border-gray-100 h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1 uppercase tracking-tight">AI Preview Area</h4>
                <p className="text-xs text-gray-400 max-w-xs">Run a sandbox test to see how your current prompt logic performs against different shop profiles.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-8 border-b border-gray-200">
        <button 
          onClick={() => setActiveView('kpis')}
          className={`pb-4 text-sm font-bold transition-all relative ${activeView === 'kpis' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Performance KPIs
          {activeView === 'kpis' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveView('prompts')}
          className={`pb-4 text-sm font-bold transition-all relative ${activeView === 'prompts' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Prompt Management
          {activeView === 'prompts' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveView('sandbox')}
          className={`pb-4 text-sm font-bold transition-all relative ${activeView === 'sandbox' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Prompt Sandbox
          {activeView === 'sandbox' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveView('settings')}
          className={`pb-4 text-sm font-bold transition-all relative ${activeView === 'settings' ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          System Settings
          {activeView === 'settings' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />}
        </button>
      </div>

      <div className="min-h-[600px]">
        {activeView === 'kpis' && renderKPIs()}
        {activeView === 'prompts' && renderPrompts()}
        {activeView === 'sandbox' && renderSandbox()}
        {activeView === 'settings' && (
          <div className="py-20 text-center bg-white rounded-3xl border border-gray-100 shadow-sm animate-in fade-in duration-500">
            <p className="text-gray-400 font-medium italic">General settings and user permissions coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
