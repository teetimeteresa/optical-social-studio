-- ============================================================
-- Optical Social Studio - Agency Tier: Multi-Location Support
--
-- Adds a `locations` table so Agency users can manage
-- multiple optical shops under a single account.
-- ============================================================

-- ============================================================
-- 1. LOCATIONS TABLE
-- Each row represents one shop location.
-- Agency users can have up to their plan's location limit.
-- ============================================================
CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Identity
  shop_name TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',          -- City, State
  address TEXT NOT NULL DEFAULT '',           -- Full street address
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  
  -- Shop configuration
  shop_type TEXT NOT NULL DEFAULT 'independent' CHECK (shop_type IN ('independent', 'boutique', 'mobile', 'chain')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  
  -- CRITICAL: Content engine configuration (per-location!)
  exams_available BOOLEAN NOT NULL DEFAULT TRUE,
  brand_voice TEXT NOT NULL DEFAULT 'Relatable' CHECK (brand_voice IN ('Relatable', 'Clinical', 'Luxury', 'Trendy')),
  business_type TEXT NOT NULL DEFAULT 'Boutique' CHECK (business_type IN ('Boutique', 'Family-focused', 'Clinical', 'Mobile')),
  
  -- Social & content preferences
  social_platforms TEXT[] DEFAULT '{}',
  specialties TEXT[] DEFAULT '{}',
  content_frequency TEXT NOT NULL DEFAULT 'weekly' CHECK (content_frequency IN ('daily', 'weekly', 'biweekly', 'monthly')),
  
  -- Metadata
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Triggers
CREATE TRIGGER set_locations_updated_at
  BEFORE UPDATE ON locations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Indexes
CREATE INDEX idx_locations_user_id ON locations(user_id);
CREATE INDEX idx_locations_active ON locations(user_id, is_active);
CREATE INDEX idx_locations_sort ON locations(user_id, sort_order);

-- ============================================================
-- 2. RLS FOR LOCATIONS
-- Users can only access their own locations.
-- ============================================================
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own locations"
  ON locations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own locations"
  ON locations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own locations"
  ON locations FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own locations"
  ON locations FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- 3. HELPER: GET ACTIVE LOCATION PROFILE
-- Returns the engine-required fields for a given location
-- ============================================================
CREATE OR REPLACE FUNCTION get_location_engine_profile(p_location_id UUID)
RETURNS TABLE (
  exams_available BOOLEAN,
  brand_voice TEXT,
  business_type TEXT,
  shop_name TEXT,
  location TEXT
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT 
    l.exams_available,
    l.brand_voice,
    l.business_type,
    l.shop_name,
    l.location
  FROM locations l
  WHERE l.id = p_location_id
    AND l.user_id = auth.uid();
END;
$$;

-- ============================================================
-- 4. HELPER: COUNT USER'S ACTIVE LOCATIONS
-- Used by the feature access middleware to enforce plan limits
-- ============================================================
CREATE OR REPLACE FUNCTION count_active_locations(p_user_id UUID)
RETURNS INT LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  location_count INT;
BEGIN
  SELECT COUNT(*) INTO location_count
  FROM locations
  WHERE user_id = p_user_id AND is_active = TRUE;
  
  RETURN location_count;
END;
$$;