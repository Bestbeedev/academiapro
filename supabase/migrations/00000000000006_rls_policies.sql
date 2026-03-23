-- ============================================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================================

-- Helper function: get university_id for current user
CREATE OR REPLACE FUNCTION get_user_university_id()
RETURNS UUID AS $$
  SELECT university_id FROM university_admins
  WHERE user_id = auth.uid() AND is_active = true
  LIMIT 1;
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Helper function: check if user is university admin
CREATE OR REPLACE FUNCTION is_university_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM university_admins
    WHERE user_id = auth.uid() AND is_active = true
  );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- University admins: see only their own university
CREATE POLICY "Admins see their university" ON universities
  FOR SELECT USING (id = get_user_university_id());

CREATE POLICY "Admins manage their university" ON universities
  FOR UPDATE USING (id = get_user_university_id());

-- Academic years
CREATE POLICY "Admins see their academic years" ON academic_years
  FOR ALL USING (university_id = get_user_university_id());

-- Filieres
CREATE POLICY "Admins see their filieres" ON filieres
  FOR ALL USING (university_id = get_user_university_id());

-- Unites Enseignement
CREATE POLICY "Admins see their UEs" ON unites_enseignement
  FOR ALL USING (filiere_id IN (
    SELECT id FROM filieres WHERE university_id = get_user_university_id()
  ));

-- Matieres
CREATE POLICY "Admins see their matieres" ON matieres
  FOR ALL USING (filiere_id IN (
    SELECT id FROM filieres WHERE university_id = get_user_university_id()
  ));

-- Students
CREATE POLICY "Admins see their students" ON students
  FOR ALL USING (university_id = get_user_university_id());

-- Sessions examen
CREATE POLICY "Admins see their sessions" ON sessions_examen
  FOR ALL USING (university_id = get_user_university_id());

-- Results
CREATE POLICY "Admins see their results" ON results
  FOR ALL USING (session_id IN (
    SELECT id FROM sessions_examen WHERE university_id = get_user_university_id()
  ));

-- Documents
CREATE POLICY "Admins see their documents" ON documents
  FOR ALL USING (student_id IN (
    SELECT id FROM students WHERE university_id = get_user_university_id()
  ));

-- API Keys
CREATE POLICY "Admins see their api_keys" ON api_keys
  FOR ALL USING (university_id = get_user_university_id());

-- University Admins
CREATE POLICY "Admins see their team" ON university_admins
  FOR ALL USING (university_id = get_user_university_id());

-- Support Tickets
CREATE POLICY "Admins see their tickets" ON support_tickets
  FOR ALL USING (university_id = get_user_university_id());

-- Audit Logs
CREATE POLICY "Admins see their audit logs" ON audit_logs
  FOR ALL USING (university_id = get_user_university_id());

-- Notification Logs
CREATE POLICY "Admins see their notifications" ON notification_logs
  FOR ALL USING (university_id = get_user_university_id());

-- ============================================================
-- PUBLIC ACCESS POLICIES
-- ============================================================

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
