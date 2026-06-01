// Supabase Edge Function: Stripe Webhook Handler
// Deploy with: supabase functions deploy stripe-webhook
// 
// Handles: checkout.session.completed, invoice.paid, customer.subscription.updated/deleted

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'https://esm.sh/stripe@13.10.0?deno-std=0.168.0'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
  httpClient: Stripe.createFetchHttpClient(),
})

const supabaseClient = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
)

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET')

  if (!signature || !webhookSecret) {
    return new Response('Missing stripe-signature or webhook secret', { status: 400 })
  }

  let event
  try {
    const body = await req.text()
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message)
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        const userId = session.metadata?.userId
        const planId = session.metadata?.planId
        const stripeCustomerId = session.customer
        const stripeSubscriptionId = session.subscription

        if (!userId) {
          console.error('No userId in session metadata')
          break
        }

        // Sync the user's subscription
        await supabaseClient
          .from('subscriptions')
          .upsert({
            user_id: userId,
            stripe_customer_id: stripeCustomerId,
            stripe_subscription_id: stripeSubscriptionId,
            plan_tier: planId || 'starter',
            status: 'active',
            monthly_generations_used: 0,
          })

        break
      }

      case 'invoice.paid': {
        const invoice = event.data.object
        const subscriptionId = invoice.subscription

        if (subscriptionId) {
          // Reset usage counter for the new billing period
          const { data: subs } = await supabaseClient
            .from('subscriptions')
            .select('user_id')
            .eq('stripe_subscription_id', subscriptionId)
            .single()

          if (subs?.user_id) {
            await supabaseClient
              .from('subscriptions')
              .update({
                monthly_generations_used: 0,
                status: 'active',
                current_period_end: new Date(
                  (invoice.lines?.data?.[0]?.period?.end || 0) * 1000
                ).toISOString(),
              })
              .eq('stripe_subscription_id', subscriptionId)
          }
        }
        break
      }

      case 'customer.subscription.updated': {
        const sub = event.data.object
        const status = sub.status

        const { data: existing } = await supabaseClient
          .from('subscriptions')
          .select('id')
          .eq('stripe_subscription_id', sub.id)
          .single()

        if (existing) {
          await supabaseClient
            .from('subscriptions')
            .update({
              status,
              current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
              canceled_at: sub.canceled_at ? new Date(sub.canceled_at * 1000).toISOString() : null,
            })
            .eq('stripe_subscription_id', sub.id)
        }
        break
      }

      case 'customer.subscription.deleted': {
        const deletedSub = event.data.object
        await supabaseClient
          .from('subscriptions')
          .update({
            status: 'canceled',
            canceled_at: new Date().toISOString(),
          })
          .eq('stripe_subscription_id', deletedSub.id)
        break
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('Webhook handler error:', err)
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})