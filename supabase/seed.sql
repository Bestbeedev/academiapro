-- ============================================================
-- SEED DATA
-- Run this to create initial test data
-- ============================================================

-- Insert a test university
INSERT INTO universities (name, slug, contact_email, country, plan, primary_color)
VALUES (
  'Université de Test',
  'universite-test',
  'admin@universite-test.edu',
  'Bénin',
  'pro',
  '#1B4F8A'
);

-- Insert an academic year
INSERT INTO academic_years (university_id, label, is_active, started_at, ended_at)
SELECT 
  id,
  '2024-2025',
  true,
  '2024-09-01',
  '2025-06-30'
FROM universities WHERE slug = 'universite-test';

-- Insert a filiere
INSERT INTO filieres (university_id, academic_year_id, code, label, niveau)
SELECT 
  u.id,
  ay.id,
  'GL',
  'Génie Logiciel',
  'Licence 3'
FROM universities u
JOIN academic_years ay ON ay.university_id = u.id
WHERE u.slug = 'universite-test';

-- Insert a unite d''enseignement
INSERT INTO unites_enseignement (filiere_id, code, label, semestre, order_index)
SELECT 
  f.id,
  'UE1',
  'Programmation Avancée',
  1,
  1
FROM filieres f
JOIN universities u ON u.id = f.university_id
WHERE u.slug = 'universite-test';

-- Insert matieres
INSERT INTO matieres (ue_id, filiere_id, code, label, coefficient, has_cc, has_ds)
SELECT 
  ue.id,
  f.id,
  'PROG101',
  'Algorithmes et Structures de Données',
  3,
  true,
  true
FROM unites_enseignement ue
JOIN filieres f ON f.id = ue.filiere_id
JOIN universities u ON u.id = f.university_id
WHERE u.slug = 'universite-test';

INSERT INTO matieres (ue_id, filiere_id, code, label, coefficient, has_cc, has_ds)
SELECT 
  ue.id,
  f.id,
  'PROG102',
  'Programmation Orientée Objet',
  4,
  true,
  true
FROM unites_enseignement ue
JOIN filieres f ON f.id = ue.filiere_id
JOIN universities u ON u.id = f.university_id
WHERE u.slug = 'universite-test';

-- Insert students
INSERT INTO students (university_id, filiere_id, matricule, full_name, email, access_code)
SELECT 
  u.id,
  f.id,
  'MAT2024001',
  'KOFFI Jean',
  'jean.koffi@email.com',
  '123456'
FROM universities u
JOIN filieres f ON f.university_id = u.id
WHERE u.slug = 'universite-test';

INSERT INTO students (university_id, filiere_id, matricule, full_name, email, access_code)
SELECT 
  u.id,
  f.id,
  'MAT2024002',
  'AMINATA Diallo',
  'aminata.diallo@email.com',
  '654321'
FROM universities u
JOIN filieres f ON f.university_id = u.id
WHERE u.slug = 'universite-test';

-- Insert a session
INSERT INTO sessions_examen (university_id, filiere_id, academic_year_id, label, type, semestre, status)
SELECT 
  u.id,
  f.id,
  ay.id,
  'Session Normale - Semestre 1',
  'normale',
  1,
  'preparation'
FROM universities u
JOIN filieres f ON f.university_id = u.id
JOIN academic_years ay ON ay.university_id = u.id
WHERE u.slug = 'universite-test';
