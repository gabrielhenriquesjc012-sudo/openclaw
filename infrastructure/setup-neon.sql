-- Setup Neon PostgreSQL for OpenClaw Marketing SaaS
CREATE SCHEMA IF NOT EXISTS marketing;

CREATE TABLE IF NOT EXISTS marketing.conversions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  source TEXT NOT NULL,
  funnel TEXT NOT NULL,
  revenue NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_conversions_created ON marketing.conversions(created_at);
CREATE INDEX IF NOT EXISTS idx_conversions_source ON marketing.conversions(source);

GRANT ALL ON SCHEMA marketing TO neondb_owner;
GRANT ALL ON ALL TABLES IN SCHEMA marketing TO neondb_owner;
