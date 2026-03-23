-- ── STUDENTS ──────────────────────────────────────────────────
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Enable RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions_examen ENABLE ROW LEVEL SECURITY;

-- Indexes
CREATE INDEX idx_students_university ON students(university_id);
CREATE INDEX idx_students_matricule ON students(matricule);
CREATE INDEX idx_students_filiere ON students(filiere_id);
CREATE INDEX idx_sessions_university ON sessions_examen(university_id);
CREATE INDEX idx_sessions_filiere ON sessions_examen(filiere_id);
CREATE INDEX idx_sessions_published ON sessions_examen(is_published);
