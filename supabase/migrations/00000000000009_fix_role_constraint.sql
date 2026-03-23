-- ============================================================
-- FIX: Add 'university_admin' to allowed roles
-- This fixes the check constraint error on signup
-- ============================================================

-- Drop existing constraint and recreate with university_admin
ALTER TABLE user_profiles DROP CONSTRAINT IF EXISTS user_profiles_role_check;

ALTER TABLE user_profiles ADD CONSTRAINT user_profiles_role_check 
  CHECK (role IN ('saas_admin', 'university_admin', 'super_admin_univ', 'secretariat', 'lecteur'));
