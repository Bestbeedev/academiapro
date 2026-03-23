-- ── RESULTS ───────────────────────────────────────────────────
CREATE TABLE results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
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
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  session_id UUID NOT NULL REFERENCES sessions_examen(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('releve_notes', 'pv_deliberation')),
  pdf_url TEXT,
  qr_token TEXT UNIQUE NOT NULL DEFAULT gen_random_uuid()::text,
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  download_count INTEGER DEFAULT 0
);

-- Enable RLS
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Indexes
CREATE INDEX idx_results_session ON results(session_id);
CREATE INDEX idx_results_student ON results(student_id);
CREATE INDEX idx_results_matiere ON results(matiere_id);
CREATE INDEX idx_documents_student ON documents(student_id);
CREATE INDEX idx_documents_session ON documents(session_id);
CREATE INDEX idx_documents_qr_token ON documents(qr_token);
