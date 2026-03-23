CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── UNIVERSITIES ──────────────────────────────────────────────
CREATE TABLE universities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#1B4F8A',
  plan TEXT NOT NULL DEFAULT 'starter' CHECK (plan IN ('starter', 'pro', 'enterprise')),
  plan_expires_at TIMESTAMPTZ,
  max_students INTEGER DEFAULT 500,
  is_active BOOLEAN DEFAULT true,
  contact_email TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT,
  website TEXT,
  acronym TEXT,
  language TEXT DEFAULT 'fr' CHECK (language IN ('fr', 'en')),
  timezone TEXT DEFAULT 'Africa/Porto-Novo',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── ACADEMIC YEARS ────────────────────────────────────────────
CREATE TABLE academic_years (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  started_at DATE NOT NULL,
  ended_at DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;

-- Indexes
CREATE INDEX idx_universities_slug ON universities(slug);
CREATE INDEX idx_academic_years_university ON academic_years(university_id);
