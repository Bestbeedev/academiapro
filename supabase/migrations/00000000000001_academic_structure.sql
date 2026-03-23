-- ── FILIERES ──────────────────────────────────────────────────
CREATE TABLE filieres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filiere_id UUID NOT NULL REFERENCES filieres(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  semestre SMALLINT NOT NULL CHECK (semestre IN (1, 2)),
  coefficient_total NUMERIC(5,2) DEFAULT 0,
  order_index INTEGER DEFAULT 0
);

-- ── MATIERES ──────────────────────────────────────────────────
CREATE TABLE matieres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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

-- Enable RLS
ALTER TABLE filieres ENABLE ROW LEVEL SECURITY;
ALTER TABLE unites_enseignement ENABLE ROW LEVEL SECURITY;
ALTER TABLE matieres ENABLE ROW LEVEL SECURITY;

-- Indexes
CREATE INDEX idx_filieres_university ON filieres(university_id);
CREATE INDEX idx_filieres_academic_year ON filieres(academic_year_id);
CREATE INDEX idx_ue_filiere ON unites_enseignement(filiere_id);
CREATE INDEX idx_matieres_ue ON matieres(ue_id);
CREATE INDEX idx_matieres_filiere ON matieres(filiere_id);
