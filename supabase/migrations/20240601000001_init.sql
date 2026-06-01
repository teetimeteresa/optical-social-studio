-- ============================================================
-- Optical Social Studio - Database Schema
-- 
-- Tables:
--   1. profiles            - Business onboarding details
--   2. generated_content    - Log of AI-generated content
--   3. saved_content        - User's saved/favorited library
--   4. subscriptions        - Stripe subscription & usage tracking
--   5. campaigns           - Saved campaign structures
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. PROFILES TABLE
-- Stores business onboarding information from the multistep form.
-- The 'exams_available' flag is critical for the content engine.
-- ============================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Shop identity
  shop_name TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  shop_type TEXT NOT NULL DEFAULT 'independent' CHECK (shop_type IN ('independent', 'boutique', 'mobile', 'chain')),
  number_of_locations TEXT NOT NULL DEFAULT '1',
  
  -- Social & content preferences
  social_platforms TEXT[] DEFAULT '{}',
  specialties TEXT[] DEFAULT '{}',
  brand_voice TEXT NOT NULL DEFAULT 'Relatable' CHECK (brand_voice IN ('Relatable', 'Clinical', 'Luxury', 'Trendy')),
  business_type TEXT NOT NULL DEFAULT 'Boutique' CHECK (business_type IN ('Boutique', 'Family-focused', 'Clinical', 'Mobile')),
  content_frequency TEXT NOT NULL DEFAULT 'weekly' CHECK (content_frequency IN ('daily', 'weekly', 'biweekly', 'monthly')),
  
  -- ⚠️ CRITICAL for content engine: Controls CTA & category filtering
  exams_available BOOLEAN NOT NULL DEFAULT TRUE,
  
  -- Metadata
  onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at on profile changes
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Index for fast user lookups
CREATE INDEX idx_profiles_user_id ON profiles(user_id);

-- ============================================================
-- 2. GENERATED CONTENT TABLE
-- Logs every piece of content the AI generates for a user.
-- This powers the dashboard stats and usage tracking.
-- ============================================================
CREATE TABLE generated_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- What was generated
  category_id INT NOT NULL CHECK (category_id BETWEEN 1 AND 30),
  category_name TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('Instagram', 'Facebook', 'TikTok', 'Email', 'In-Store Signage')),
  tone TEXT NOT NULL,
  variation TEXT, -- NULL, 'short', 'funny', 'technical', 'minimalist'
  brand_voice TEXT NOT NULL DEFAULT 'Relatable',
  
  -- The actual content
  prompt_text TEXT NOT NULL,
  generated_text TEXT, -- Populated after AI responds
  hashtags TEXT[] DEFAULT '{}',
  
  -- Context
  custom_context TEXT,
  exams_available_at_generation BOOLEAN NOT NULL DEFAULT TRUE,
  
  -- Metadata
  source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'calendar', 'campaign')),
  source_id UUID, -- Links to calendar entry or campaign if applicable
  is_draft BOOLEAN NOT NULL DEFAULT FALSE,
  
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for filtering and stats
CREATE INDEX idx_generated_content_user_id ON generated_content(user_id);
CREATE INDEX idx_generated_content_category ON generated_content(user_id, category_id);
CREATE INDEX idx_generated_content_created ON generated_content(user_id, created_at DESC);
CREATE INDEX idx_generated_content_platform ON generated_content(user_id, platform);

-- ============================================================
-- 3. SAVED CONTENT TABLE
-- User's personal library of saved/favorited posts.
-- This is the "My Library" feature.
-- ============================================================
CREATE TABLE saved_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  generated_content_id UUID REFERENCES generated_content(id) ON DELETE SET NULL,
  
  -- Snapshot of the saved content (in case generated content is deleted)
  title TEXT NOT NULL DEFAULT '',
  content_text TEXT NOT NULL,
  platform TEXT NOT NULL DEFAULT 'Instagram',
  category_id INT,
  category_name TEXT,
  tone TEXT,
  hashtags TEXT[] DEFAULT '{}',
  
  -- Organization
  collection TEXT DEFAULT 'General' NOT NULL, -- User-defined collections: 'Seasonal', 'Promos', 'Evergreen'
  is_favorited BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT DEFAULT '',
  
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_saved_content_updated_at
  BEFORE UPDATE ON saved_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_saved_content_user_id ON saved_content(user_id);
CREATE INDEX idx_saved_content_collection ON saved_content(user_id, collection);
CREATE INDEX idx_saved_content_favorited ON saved_content(user_id, is_favorited);

-- ============================================================
-- 4. SUBSCRIPTIONS TABLE
-- Tracks Stripe subscription status and usage limits.
-- ============================================================
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Stripe data
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  stripe_price_id TEXT,
  
  -- Plan info
  plan_tier TEXT NOT NULL DEFAULT 'free' CHECK (plan_tier IN ('free', 'starter', 'pro', 'agency')),
  plan_name TEXT NOT NULL DEFAULT 'Free Trial',
  status TEXT NOT NULL DEFAULT 'trialing' CHECK (status IN ('trialing', 'active', 'past_due', 'canceled', 'incomplete')),
  
  -- Usage limits (per billing cycle)
  monthly_generation_limit INT NOT NULL DEFAULT 50,
  monthly_generations_used INT NOT NULL DEFAULT 0,
  storage_limit_mb INT NOT NULL DEFAULT 100,
  
  -- Dates
  trial_start TIMESTAMPTZ,
  trial_end TIMESTAMPTZ,
  current_period_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  current_period_end TIMESTAMPTZ,
  canceled_at TIMESTAMPTZ,
  
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- ============================================================
-- 5. CAMPAIGNS TABLE
-- Saved campaign structures with generated content.
-- ============================================================
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Campaign identity
  theme_id TEXT NOT NULL, -- References CAMPAIGN_THEMES in the code
  name TEXT NOT NULL,
  goal TEXT NOT NULL DEFAULT '',
  
  -- Promo details (JSON for flexibility)
  promo_details JSONB DEFAULT '{}',
  
  -- Campaign status
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'active', 'completed', 'archived')),
  scheduled_start DATE,
  scheduled_end DATE,
  
  -- Links to generated posts
  post_ids UUID[] DEFAULT '{}',
  
  -- Stats
  total_posts INT NOT NULL DEFAULT 0,
  completed_posts INT NOT NULL DEFAULT 0,
  
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_campaigns_updated_at
  BEFORE UPDATE ON campaigns
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX idx_campaigns_user_id ON campaigns(user_id);
CREATE INDEX idx_campaigns_status ON campaigns(user_id, status);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Users can only access their own data.
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- PROFILES RLS
-- ============================================================
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own profile"
  ON profiles FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- GENERATED CONTENT RLS
-- ============================================================
CREATE POLICY "Users can view own generated content"
  ON generated_content FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own generated content"
  ON generated_content FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own generated content"
  ON generated_content FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own generated content"
  ON generated_content FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- SAVED CONTENT RLS
-- ============================================================
CREATE POLICY "Users can view own saved content"
  ON saved_content FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved content"
  ON saved_content FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own saved content"
  ON saved_content FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved content"
  ON saved_content FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- SUBSCRIPTIONS RLS
-- ============================================================
CREATE POLICY "Users can view own subscription"
  ON subscriptions FOR SELECT
  USING (auth.uid() = user_id);

-- Only the system/triggers can insert/update subscriptions
CREATE POLICY "Service can manage subscriptions"
  ON subscriptions FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- CAMPAIGNS RLS
-- ============================================================
CREATE POLICY "Users can view own campaigns"
  ON campaigns FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own campaigns"
  ON campaigns FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own campaigns"
  ON campaigns FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own campaigns"
  ON campaigns FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- USAGE FUNCTIONS
-- ============================================================

-- Get remaining generations for the current billing period
CREATE OR REPLACE FUNCTION get_remaining_generations(p_user_id UUID)
RETURNS INT AS $$
DECLARE
  remaining INT;
BEGIN
  SELECT (monthly_generation_limit - monthly_generations_used)
  INTO remaining
  FROM subscriptions
  WHERE user_id = p_user_id;
  
  RETURN COALESCE(remaining, 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Increment generation counter
CREATE OR REPLACE FUNCTION increment_generation_usage(p_user_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE subscriptions
  SET monthly_generations_used = monthly_generations_used + 1,
      updated_at = NOW()
  WHERE user_id = p_user_id
  AND monthly_generations_used < monthly_generation_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get subscription tier details
CREATE OR REPLACE FUNCTION get_subscription_details(p_user_id UUID)
RETURNS TABLE (
  plan_tier TEXT,
  plan_name TEXT,
  status TEXT,
  remaining_generations INT,
  total_limit INT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    s.plan_tier,
    s.plan_name,
    s.status,
    (s.monthly_generation_limit - s.monthly_generations_used) AS remaining_generations,
    s.monthly_generation_limit AS total_limit
  FROM subscriptions s
  WHERE s.user_id = p_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;