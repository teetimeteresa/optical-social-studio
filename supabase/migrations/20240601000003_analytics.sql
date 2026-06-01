-- ============================================================
-- Optical Social Studio - Growth Analytics & Funnel Tracking
--
-- Tracks key conversion funnel events:
--   1. signup_completed      - User created account
--   2. onboarding_started    - User began business profile setup
--   3. onboarding_completed  - User finished business profile
--   4. first_content_generated - User's first AI generation
--   5. content_generated     - Any subsequent generation
--   6. calendar_viewed       - User viewed 30-day calendar
--   7. campaign_created      - User created a campaign
--   8. pricing_page_viewed   - User visited pricing page
--   9. checkout_initiated    - User clicked "Upgrade" / started Stripe
--  10. checkout_completed    - Successful Stripe payment
--  11. checkout_canceled     - User abandoned checkout
--  12. content_saved         - User saved content to library
-- ============================================================

CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Identity
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  anonymous_id TEXT, -- For tracking before authentication
  
  -- Session
  session_id TEXT,
  
  -- Event details
  event_name TEXT NOT NULL,
  event_category TEXT NOT NULL DEFAULT 'funnel'
    CHECK (event_category IN ('funnel', 'engagement', 'billing', 'content', 'navigation')),
  
  -- Properties (JSONB for flexibility)
  properties JSONB DEFAULT '{}',
  
  -- Page context
  page_url TEXT,
  referrer TEXT,
  user_agent TEXT,
  
  -- Timestamp
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for analytics queries
CREATE INDEX idx_analytics_event_name ON analytics_events(event_name);
CREATE INDEX idx_analytics_event_category ON analytics_events(event_category);
CREATE INDEX idx_analytics_user_id ON analytics_events(user_id);
CREATE INDEX idx_analytics_created ON analytics_events(created_at);
CREATE INDEX idx_analytics_date ON analytics_events((created_at::date));

-- Composite indexes for funnel analysis
CREATE INDEX idx_analytics_funnel ON analytics_events(event_name, created_at DESC);
CREATE INDEX idx_analytics_user_funnel ON analytics_events(user_id, event_name, created_at DESC);

-- RLS: Admins can read all events, users can see their own
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Users can view their own events
CREATE POLICY "Users can view own events"
  ON analytics_events FOR SELECT
  USING (auth.uid() = user_id);

-- Service role can insert events (called from Edge Functions)
CREATE POLICY "Service can insert events"
  ON analytics_events FOR INSERT
  WITH CHECK (true);

-- ============================================================
-- ANALYTICS QUERY FUNCTIONS
-- ============================================================

-- Get funnel summary (requires service_role for full data)
CREATE OR REPLACE FUNCTION get_funnel_summary()
RETURNS TABLE (
  event_name TEXT,
  total_count BIGINT,
  unique_users BIGINT,
  last_7_days BIGINT,
  last_30_days BIGINT
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT
    ae.event_name,
    COUNT(*)::BIGINT AS total_count,
    COUNT(DISTINCT ae.user_id)::BIGINT AS unique_users,
    COUNT(*) FILTER (WHERE ae.created_at >= NOW() - INTERVAL '7 days')::BIGINT AS last_7_days,
    COUNT(*) FILTER (WHERE ae.created_at >= NOW() - INTERVAL '30 days')::BIGINT AS last_30_days
  FROM analytics_events ae
  GROUP BY ae.event_name
  ORDER BY total_count DESC;
END;
$$;

-- Get conversion funnel (signup → first content → checkout)
CREATE OR REPLACE FUNCTION get_conversion_funnel()
RETURNS TABLE (
  stage TEXT,
  user_count BIGINT,
  conversion_rate NUMERIC
) LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  total_signups BIGINT;
BEGIN
  SELECT COUNT(DISTINCT user_id) INTO total_signups
  FROM analytics_events
  WHERE event_name = 'signup_completed'
    AND user_id IS NOT NULL;

  IF total_signups = 0 THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    'Total Signups'::TEXT AS stage,
    total_signups AS user_count,
    100.0::NUMERIC AS conversion_rate
  UNION ALL
  SELECT
    'First Content Generated'::TEXT,
    COUNT(DISTINCT user_id)::BIGINT,
    ROUND((COUNT(DISTINCT user_id)::NUMERIC / total_signups) * 100, 1)
  FROM analytics_events
  WHERE event_name = 'first_content_generated'
    AND user_id IS NOT NULL
  UNION ALL
  SELECT
    'Checkout Initiated'::TEXT,
    COUNT(DISTINCT user_id)::BIGINT,
    ROUND((COUNT(DISTINCT user_id)::NUMERIC / total_signups) * 100, 1)
  FROM analytics_events
  WHERE event_name = 'checkout_initiated'
    AND user_id IS NOT NULL
  UNION ALL
  SELECT
    'Checkout Completed'::TEXT,
    COUNT(DISTINCT user_id)::BIGINT,
    ROUND((COUNT(DISTINCT user_id)::NUMERIC / total_signups) * 100, 1)
  FROM analytics_events
  WHERE event_name = 'checkout_completed'
    AND user_id IS NOT NULL;
END;
$$;

-- Get daily active users for the last N days
CREATE OR REPLACE FUNCTION get_daily_active_users(p_days INT DEFAULT 30)
RETURNS TABLE (
  date DATE,
  active_users BIGINT,
  events_count BIGINT
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT
    ae.created_at::DATE AS date,
    COUNT(DISTINCT ae.user_id)::BIGINT AS active_users,
    COUNT(*)::BIGINT AS events_count
  FROM analytics_events ae
  WHERE ae.created_at >= NOW() - (p_days || ' days')::INTERVAL
    AND ae.user_id IS NOT NULL
  GROUP BY ae.created_at::DATE
  ORDER BY date DESC;
END;
$$;

-- Get top events by volume
CREATE OR REPLACE FUNCTION get_top_events(p_limit INT DEFAULT 20)
RETURNS TABLE (
  event_name TEXT,
  event_category TEXT,
  total_count BIGINT
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT
    ae.event_name,
    ae.event_category,
    COUNT(*)::BIGINT AS total_count
  FROM analytics_events ae
  GROUP BY ae.event_name, ae.event_category
  ORDER BY total_count DESC
  LIMIT p_limit;
END;
$$;