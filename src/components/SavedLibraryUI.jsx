import React, { useState, useEffect } from 'react'

export default function SavedLibraryUI() {
  const [savedPosts, setSavedPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching saved posts from DB
    setTimeout(() => {
      setSavedPosts([
        {
          id: 1,
          title: 'Spring Frame Trends',
          category: 'Product & Style',
          platform: 'Instagram',
          content: 'The bridge fit on your frames is where comfort meets style. 👓...',
          date: '2025-05-15'
        },
        {
          id: 2,
          title: 'Eye Exam Reminder',
          category: 'Education & Tech',
          platform: 'Facebook',
          content: 'When was your last comprehensive eye exam? 👁️...',
          date: '2025-05-10'
        },
        {
          id: 3,
          title: 'New Garrett Leight Arrival',
          category: 'New Inventory',
          platform: 'Instagram',
          content: 'The California sun just hit our shelves. ☀️ Garrett Leight California Optical...',
          date: '2025-05-01'
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const handleDelete = (id) => {
    setSavedPosts(savedPosts.filter(post => post.id !== id))
  }

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content)
    alert('Copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-500">Loading your creative library...</p>
      </div>
    )
  }

  if (savedPosts.length === 0) {
    return (
      <div className="py-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-200">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Your library is empty</h3>
        <p className="text-gray-500 max-w-sm mx-auto mb-8">Start generating content and save your favorites here for easy access later.</p>
        <button className="px-6 py-2 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors">
          Go to Generator
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 uppercase tracking-tight">Saved Content Library</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 font-bold uppercase">{savedPosts.length} Posts Saved</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedPosts.map(post => (
          <div key={post.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:border-primary-200 transition-all">
            <div className="p-6 flex-grow">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2 py-1 bg-primary-50 text-primary-700 text-[9px] font-black rounded uppercase tracking-widest">
                  {post.platform}
                </span>
                <span className="text-[10px] text-gray-400 font-medium">{post.date}</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{post.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed mb-4">
                {post.content}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Category: {post.category}</span>
              </div>
            </div>
            <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
              <button 
                onClick={() => handleCopy(post.content)}
                className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center gap-1"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                Copy
              </button>
              <div className="flex items-center gap-3">
                <button className="text-xs font-bold text-gray-400 hover:text-gray-600">Edit</button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="text-xs font-bold text-red-400 hover:text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
