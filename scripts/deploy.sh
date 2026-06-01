#!/bin/bash
# ============================================================
# Optical Social Studio - Production Deployment Script
# Run this script to deploy all services to production.
# ============================================================
set -e

echo "🚀 Optical Social Studio - Production Deployment"
echo "================================================"

# --- Prerequisites ---
echo ""
echo "📋 Prerequisites:"
echo "  1. Supabase account with project created"
echo "  2. Supabase access token (set SUPABASE_ACCESS_TOKEN env var)"
echo "  3. Stripe account with products created"
echo "  4. OpenAI or Gemini API key"
echo ""

# Check for Supabase access token
if [ -z "$SUPABASE_ACCESS_TOKEN" ]; then
  echo "❌ SUPABASE_ACCESS_TOKEN not set. Get one from: https://supabase.com/dashboard/account/tokens"
  echo ""
  read -p "Enter your Supabase access token: " SUPABASE_ACCESS_TOKEN
  export SUPABASE_ACCESS_TOKEN
fi

# Verify Supabase CLI
if ! command -v supabase &> /dev/null; then
  echo "📥 Installing Supabase CLI..."
  npm install -g supabase
fi

echo "🔗 Supabase CLI version: $(supabase --version)"

# --- Step 1: Link Supabase Project ---
echo ""
echo "🔗 Step 1: Linking Supabase project..."
supabase link --project-ref "$SUPABASE_PROJECT_ID"
echo "✅ Project linked!"

# --- Step 2: Run Database Migrations ---
echo ""
echo "🗄️  Step 2: Running database migrations..."
echo "   Run these SQL files in Supabase Dashboard > SQL Editor:"
echo "   1. supabase/migrations/20240601000001_init.sql"
echo "   2. supabase/migrations/20240601000002_agency_locations.sql"
echo "   3. supabase/migrations/20240601000003_analytics.sql"
echo ""
read -p "Have you run all 3 migrations? (y/N): " migrations_done
if [ "$migrations_done" != "y" ]; then
  echo "⚠️  Please run the migrations in the Supabase SQL Editor before continuing."
  exit 1
fi
echo "✅ Migrations confirmed!"

# --- Step 3: Set Edge Function Secrets ---
echo ""
echo "🔐 Step 3: Setting Edge Function secrets..."

# Prompt for required secrets
read -p "Enter Stripe Secret Key (sk_test_... or sk_live_...): " STRIPE_SECRET_KEY
read -p "Enter Stripe Webhook Secret (whsec_...): " STRIPE_WEBHOOK_SECRET
read -p "Enter AI Provider (openai/gemini) [openai]: " AI_PROVIDER
AI_PROVIDER=${AI_PROVIDER:-openai}

if [ "$AI_PROVIDER" = "openai" ]; then
  read -p "Enter OpenAI API Key (sk-...): " OPENAI_API_KEY
else
  read -p "Enter Gemini API Key: " GEMINI_API_KEY
fi

# Set secrets
echo "Setting secrets..."
supabase secrets set STRIPE_SECRET_KEY="$STRIPE_SECRET_KEY"
supabase secrets set STRIPE_WEBHOOK_SECRET="$STRIPE_WEBHOOK_SECRET"
supabase secrets set AI_PROVIDER="$AI_PROVIDER"

if [ -n "$OPENAI_API_KEY" ]; then
  supabase secrets set OPENAI_API_KEY="$OPENAI_API_KEY"
fi
if [ -n "$GEMINI_API_KEY" ]; then
  supabase secrets set GEMINI_API_KEY="$GEMINI_API_KEY"
fi

echo "✅ Secrets set!"

# --- Step 4: Deploy Edge Functions ---
echo ""
echo "⚡ Step 4: Deploying Edge Functions..."

FUNCTIONS=("generate-content" "create-checkout-session" "create-portal-session" "stripe-webhook")

for func in "${FUNCTIONS[@]}"; do
  echo "  Deploying $func..."
  supabase functions deploy "$func" --project-ref "$SUPABASE_PROJECT_ID"
done

echo "✅ All Edge Functions deployed!"

# --- Step 5: Build Frontend ---
echo ""
echo "🏗️  Step 5: Building frontend..."
cd /home/team/shared/optical-social-studio

# Verify .env exists
if [ ! -f .env ]; then
  echo "⚠️  No .env file found. Creating from .env.example..."
  cp .env.example .env
  echo "⚠️  Please edit .env with your actual values!"
  echo "   Required: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY,"
  echo "   VITE_STRIPE_PUBLISHABLE_KEY, VITE_STRIPE_PRICE_STARTER,"
  echo "   VITE_STRIPE_PRICE_PRO, VITE_STRIPE_PRICE_AGENCY"
  echo ""
  read -p "Press Enter after editing .env: " edited
fi

npm run build
echo "✅ Frontend build complete! (dist/ folder ready)"

# --- Step 6: Deploy Frontend ---
echo ""
echo "🌐 Step 6: Deploy frontend..."
echo "  Deploy the 'dist/' folder to your hosting provider."
echo ""
echo "  Option A: Vercel"
echo "    npx vercel --prod"
echo ""
echo "  Option B: Netlify"
echo "    npx netlify deploy --prod"
echo ""
echo "  Option C: Manual upload"
echo "    Upload dist/ to any static host (Cloudflare Pages, S3, etc.)"

# --- Step 7: Configure Stripe Webhook ---
echo ""
echo "🪝  Step 7: Stripe webhook configuration..."
echo "  In Stripe Dashboard > Developers > Webhooks:"
echo "  Endpoint URL: https://$SUPABASE_PROJECT_ID.supabase.co/functions/v1/stripe-webhook"
echo "  Events to subscribe:"
echo "    - checkout.session.completed"
echo "    - invoice.paid"
echo "    - customer.subscription.updated"
echo "    - customer.subscription.deleted"
echo ""
echo "  Use the webhook signing secret you entered earlier."

# --- Summary ---
echo ""
echo "================================================"
echo "✅  Deployment Complete!"
echo "================================================"
echo ""
echo "Next steps:"
echo "  1. Test signup flow at your frontend URL"
echo "  2. Test content generation"
echo "  3. Test Stripe checkout (use test card: 4242 4242 4242 4242)"
echo "  4. Check Edge Function logs in Supabase Dashboard"
echo ""
echo "Monitoring:"
echo "  - Supabase Dashboard: https://supabase.com/dashboard/project/$SUPABASE_PROJECT_ID"
echo "  - Stripe Dashboard: https://dashboard.stripe.com"
echo ""
echo "Happy launching! 🎉"