import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { supabase, getCurrentSession, getCurrentUser, signOut as supabaseSignOut } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function initAuth() {
      try {
        const { session: existingSession, error: sessionError } = await getCurrentSession()
        if (sessionError) throw sessionError

        if (existingSession) {
          // Check if session is expired
          const expiresAt = existingSession.expires_at
          if (expiresAt && Date.now() / 1000 > expiresAt) {
            // Session expired — try to refresh
            const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession()
            if (refreshError || !refreshData.session) {
              if (isMounted) {
                setUser(null)
                setSession(null)
                setLoading(false)
              }
              return
            }
            if (isMounted) {
              setSession(refreshData.session)
              setUser(refreshData.session.user)
            }
            return
          }

          if (isMounted) setSession(existingSession)
          const { user: currentUser } = await getCurrentUser()
          if (isMounted) setUser(currentUser)
        }
      } catch (err) {
        console.error('Auth initialization error:', err)
        if (isMounted) setError(err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    initAuth()

    // Listen for all auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, currentSession) => {
      if (!isMounted) return
      
      switch (event) {
        case 'SIGNED_IN':
        case 'TOKEN_REFRESHED':
          setSession(currentSession)
          setUser(currentSession?.user ?? null)
          setError(null)
          break
        case 'SIGNED_OUT':
        case 'USER_DELETED':
          setSession(null)
          setUser(null)
          setError(null)
          break
        case 'USER_UPDATED':
          setUser(currentSession?.user ?? null)
          break
      }
      setLoading(false)
    })

    return () => {
      isMounted = false
      subscription?.unsubscribe()
    }
  }, [])

  const signOut = useCallback(async () => {
    setLoading(true)
    try {
      const { error } = await supabaseSignOut()
      if (error) throw error
      setUser(null)
      setSession(null)
    } catch (err) {
      console.error('Sign out error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const refreshSession = useCallback(async () => {
    try {
      const { data, error } = await supabase.auth.refreshSession()
      if (error) throw error
      setSession(data.session)
      setUser(data.session?.user ?? null)
      return data.session
    } catch (err) {
      console.error('Session refresh error:', err)
      return null
    }
  }, [])

  const value = {
    user,
    session,
    loading,
    error,
    signOut,
    refreshSession,
    isAuthenticated: !!user && !!session,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}