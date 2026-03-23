-- ============================================================
-- AcademiaPro — Supabase Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── UNIVERSITIES ──────────────────────────────────────────────
CREATE TABLE universities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  started_at DATE NOT NULL,
  ended_at DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── FILIERES ──────────────────────────────────────────────────
CREATE TABLE filieres (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  academic_year_id UUID REFERENCES academic_years(id),
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  niveau TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── UNITES ENSEIGNEMENT ───────────────────────────────────────
CREATE TABLE unites_enseignement (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  filiere_id UUID NOT NULL REFERENCES filieres(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  semestre SMALLINT NOT NULL CHECK (semestre IN (1, 2)),
  coefficient_total NUMERIC(5,2) DEFAULT 0,
  order_index INTEGER DEFAULT 0
);

-- ── MATIERES ──────────────────────────────────────────────────
CREATE TABLE matieres (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ue_id UUID REFERENCES unites_enseignement(id) ON DELETE CASCADE,
  filiere_id UUID NOT NULL REFERENCES filieres(id),
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  coefficient NUMERIC(5,2) NOT NULL DEFAULT 1,
  has_cc BOOLEAN DEFAULT true,
  has_ds BOOLEAN DEFAULT true,
  note_eliminatoire NUMERIC(5,2) DEFAULT 7,
  order_index INTEGER DEFAULT 0
);

-- ── STUDENTS ──────────────────────────────────────────────────
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  filiere_id UUID REFERENCES filieres(id),
  matricule TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  access_code TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── SESSIONS EXAMEN ───────────────────────────────────────────
CREATE TABLE sessions_examen (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  filiere_id UUID NOT NULL REFERENCES filieres(id),
  academic_year_id UUID REFERENCES academic_years(id),
  label TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'normale' CHECK (type IN ('normale', 'rattrapage', 'partiel')),
  semestre SMALLINT NOT NULL CHECK (semestre IN (1, 2)),
  status TEXT NOT NULL DEFAULT 'preparation' CHECK (status IN ('preparation', 'active', 'cloturee')),
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  public_link_enabled BOOLEAN DEFAULT false,
  public_link_token TEXT UNIQUE,
  public_link_expires_at TIMESTAMPTZ,
  started_at DATE,
  ended_at DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── RESULTS ───────────────────────────────────────────────────
CREATE TABLE results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  matiere_id UUID NOT NULL REFERENCES matieres(id),
  cc NUMERIC(5,2),
  ds NUMERIC(5,2),
  moy NUMERIC(5,2),
  statut TEXT NOT NULL DEFAULT 'ajourné' CHECK (statut IN ('admis', 'ajourné', 'absent', 'dispensé')),
  rang INTEGER,
  mention TEXT,
  imported_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(session_id, student_id, matiere_id)
);

-- ── DOCUMENTS ─────────────────────────────────────────────────
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('releve_notes', 'pv_deliberation')),
  pdf_url TEXT,
  qr_token TEXT UNIQUE NOT NULL DEFAULT uuid_generate_v4()::text,
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  download_count INTEGER DEFAULT 0
);

-- ── API KEYS ──────────────────────────────────────────────────
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  key_hash TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL,
  last_used_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── UNIVERSITY ADMINS ─────────────────────────────────────────
CREATE TABLE university_admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'secretariat' CHECK (role IN ('super_admin_univ', 'secretariat', 'lecteur')),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  invited_at TIMESTAMPTZ DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);

-- ── SUPPORT TICKETS ───────────────────────────────────────────
CREATE TABLE support_tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id),
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ouvert' CHECK (status IN ('ouvert', 'en_cours', 'resolu', 'ferme')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  assigned_to UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- ── AUDIT LOGS ────────────────────────────────────────────────
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID REFERENCES universities(id),
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  details JSONB DEFAULT '{}',
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── NOTIFICATION LOGS ─────────────────────────────────────────
CREATE TABLE notification_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID NOT NULL REFERENCES universities(id),
  session_id UUID REFERENCES sessions_examen(id),
  channel TEXT NOT NULL CHECK (channel IN ('email', 'sms', 'whatsapp')),
  recipient TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('sent', 'failed', 'pending')),
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE filieres ENABLE ROW LEVEL SECURITY;
ALTER TABLE unites_enseignement ENABLE ROW LEVEL SECURITY;
ALTER TABLE matieres ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions_examen ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE university_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_logs ENABLE ROW LEVEL SECURITY;

-- Helper function: get university_id for current user
CREATE OR REPLACE FUNCTION get_user_university_id()
RETURNS UUID AS $$
  SELECT university_id FROM university_admins
  WHERE user_id = auth.uid() AND is_active = true
  LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- University admins: see only their own university
CREATE POLICY "Admins see their university" ON universities
  FOR SELECT USING (id = get_user_university_id());

CREATE POLICY "Admins see their academic years" ON academic_years
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their filieres" ON filieres
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their UEs" ON unites_enseignement
  FOR ALL USING (filiere_id IN (
    SELECT id FROM filieres WHERE university_id = get_user_university_id()
  ));

CREATE POLICY "Admins see their matieres" ON matieres
  FOR ALL USING (filiere_id IN (
    SELECT id FROM filieres WHERE university_id = get_user_university_id()
  ));

CREATE POLICY "Admins see their students" ON students
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their sessions" ON sessions_examen
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their results" ON results
  FOR ALL USING (session_id IN (
    SELECT id FROM sessions_examen WHERE university_id = get_user_university_id()
  ));

CREATE POLICY "Admins see their documents" ON documents
  FOR ALL USING (student_id IN (
    SELECT id FROM students WHERE university_id = get_user_university_id()
  ));

CREATE POLICY "Admins see their api_keys" ON api_keys
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their team" ON university_admins
  FOR ALL USING (university_id = get_user_university_id());

CREATE POLICY "Admins see their tickets" ON support_tickets
  FOR ALL USING (university_id = get_user_university_id());

-- Published sessions and results: public read access
CREATE POLICY "Public can view published sessions" ON sessions_examen
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can view results of published sessions" ON results
  FOR SELECT USING (session_id IN (
    SELECT id FROM sessions_examen WHERE is_published = true
  ));

-- QR verification: anyone can verify a document
CREATE POLICY "Anyone can verify documents by QR token" ON documents
  FOR SELECT USING (true);

-- ============================================================
-- INDEXES for performance
-- ============================================================
CREATE INDEX idx_students_university ON students(university_id);
CREATE INDEX idx_students_matricule ON students(matricule);
CREATE INDEX idx_results_session ON results(session_id);
CREATE INDEX idx_results_student ON results(student_id);
CREATE INDEX idx_sessions_university ON sessions_examen(university_id);
CREATE INDEX idx_sessions_published ON sessions_examen(is_published);
CREATE INDEX idx_documents_qr_token ON documents(qr_token);
CREATE INDEX idx_api_keys_hash ON api_keys(key_hash);
CREATE INDEX idx_audit_logs_university ON audit_logs(university_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);
