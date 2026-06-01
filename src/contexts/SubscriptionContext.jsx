import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { getSubscription, createFreeSubscription } from '../lib/db/subscriptions.js'
import { checkFeatureAccess } from '../lib/featureAccess.js'

const SubscriptionContext = createContext(null)

export function SubscriptionProvider({ children }) {
  const { user, isAuthenticated } = useAuth()
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadSubscription() {
      if (!isAuthenticated || !user) {
        setSubscription(null)
        setLoading(false)
        return
      }

      try {
        const { subscription: sub, error } = await getSubscription()

        if (error || !sub) {
          // No subscription yet — create free trial
          const { subscription: newSub } = await createFreeSubscription()
          setSubscription(newSub)
        } else {
          setSubscription(sub)
        }
      } catch (err) {
        console.error('Failed to load subscription:', err)
        setSubscription(null)
      } finally {
        setLoading(false)
      }
    }

    loadSubscription()
  }, [isAuthenticated, user])

  const refreshSubscription = async () => {
    const { subscription: sub } = await getSubscription()
    setSubscription(sub)
  }

  /**
   * Check if a feature is accessible
   */
  const canAccess = (featureName) => {
    return checkFeatureAccess(subscription, featureName)
  }

  const value = {
    subscription,
    loading,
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