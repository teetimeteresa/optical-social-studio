import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useAuth } from './AuthContext'
import { getSubscription, createFreeSubscription } from '../lib/db/subscriptions.js'
import { checkFeatureAccess } from '../lib/featureAccess.js'

const SubscriptionContext = createContext(null)

export function SubscriptionProvider({ children }) {
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadSubscription() {
      // Wait for auth to settle before loading subscription
      if (authLoading) return

      if (!isAuthenticated || !user) {
        if (isMounted) {
          setSubscription(null)
          setLoading(false)
        }
        return
      }

      setLoading(true)
      try {
        const { subscription: sub, error: subError } = await getSubscription()

        if (subError) {
          console.error('Subscription fetch error:', subError)
          if (isMounted) setError(subError.message)
          // Don't create a subscription silently on error
          if (isMounted) setLoading(false)
          return
        }

        if (!sub) {
          // First time user — create free trial
          const { subscription: newSub, error: createError } = await createFreeSubscription()
          if (createError) {
            console.error('Failed to create free subscription:', createError)
            if (isMounted) setError(createError.message)
          } else {
            if (isMounted) setSubscription(newSub)
          }
        } else {
          if (isMounted) setSubscription(sub)
        }
      } catch (err) {
        console.error('Failed to load subscription:', err)
        if (isMounted) setError(err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadSubscription()

    return () => { isMounted = false }
  }, [isAuthenticated, user, authLoading])

  const refreshSubscription = useCallback(async () => {
    const { subscription: sub } = await getSubscription()
    setSubscription(sub)
    return sub
  }, [])

  const canAccess = useCallback((featureName) => {
    return checkFeatureAccess(subscription, featureName)
  }, [subscription])

  const value = {
    subscription,
    loading,
    error,
    refreshSubscription,
    canAccess,
    isActive: subscription?.status === 'active' || subscription?.status === 'trialing',
    planTier: subscription?.plan_tier || 'free',
    remainingGenerations: subscription
      ? Math.max(0, subscription.monthly_generation_limit - subscription.monthly_generations_used)
      : 0,
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}

export function useSubscription() {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}