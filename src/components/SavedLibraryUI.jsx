import React, { useState, useEffect } from 'react'
import { getLibrary, deleteSavedContent, updateSavedContent } from '../lib/db/content'

export default function SavedLibraryUI() {
  const [savedPosts, setSavedPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingPost, setEditingPost] = useState(null)
  const [editContent, setEditContent] = useState('')

  useEffect(() => {
    loadLibrary()
  }, [])

  const loadLibrary = async () => {
    setLoading(true)
    const { data, error } = await getLibrary()
    if (!error) {
      // Mapping database fields to UI fields if necessary
      setSavedPosts(data.map(item => ({
        id: item.id,
        title: item.title || item.category_name || 'Untitled Post',
        category: item.category_name,
        platform: item.platform,
        content: item.content_text,
        date: new Date(item.updated_at).toLocaleDateString()
      })))
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return
    const { error } = await deleteSavedContent(id)
    if (!error) {
      setSavedPosts(savedPosts.filter(post => post.id !== id))
    } else {
      alert('Error deleting post')
    }
  }

  const handleEdit = (post) => {
    setEditingPost(post)
    setEditContent(post.content)
  }

  const handleSaveEdit = async () => {
    if (!editingPost) return
    const { error } = await updateSavedContent(editingPost.id, { content_text: editContent })
    if (!error) {
      setSavedPosts(savedPosts.map(p => p.id === editingPost.id ? { ...p, content: editContent } : p))
      setEditingPost(null)
    } else {
      alert('Error updating post')
    }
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
                <button 
                  onClick={() => handleEdit(post)}
                  className="text-xs font-bold text-gray-400 hover:text-gray-600"
                >
                  Edit
                </button>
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

      {/* Edit Modal Overlay */}
      {editingPost && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Edit Saved Post</h3>
                <p className="text-xs text-gray-500">{editingPost.title} • {editingPost.platform}</p>
              </div>
              <button 
                onClick={() => setEditingPost(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full h-64 px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-primary-500 outline-none text-sm leading-relaxed resize-none font-sans text-gray-800"
              />
              <div className="mt-6 flex items-center justify-end gap-3">
                <button 
                  onClick={() => setEditingPost(null)}
                  className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveEdit}
                  className="px-8 py-2.5 bg-primary-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-200 hover:bg-primary-700 transition-all active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
