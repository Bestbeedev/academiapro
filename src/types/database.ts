export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "owner" | "super_admin_univ" | "secretariat" | "lecteur";
export type SaasRole = "owner" | "admin" | "support" | "finance";
export type PlanType = "starter" | "pro" | "enterprise";
export type SessionType = "normale" | "rattrapage" | "partiel";
export type SessionStatus = "preparation" | "active" | "cloturee";
export type ResultStatut = "admis" | "ajourné" | "absent" | "dispensé";
export type DocumentType = "releve_notes" | "pv_deliberation";
export type TicketStatus = "ouvert" | "en_cours" | "resolu" | "ferme";
export type TicketPriority = "low" | "medium" | "high" | "urgent";
export type NotifChannel = "email" | "sms" | "whatsapp";
export type NotifStatus = "sent" | "failed" | "pending";

export interface University {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  primary_color: string;
  plan: PlanType;
  plan_expires_at: string | null;
  max_students: number;
  is_active: boolean;
  created_at: string;
  contact_email: string;
  country: string;
  city: string | null;
  website: string | null;
  acronym: string | null;
  language: "fr" | "en";
  timezone: string;
}

export interface AcademicYear {
  id: string;
  university_id: string;
  label: string;
  is_active: boolean;
  started_at: string;
  ended_at: string | null;
  created_at: string;
}

export interface Filiere {
  id: string;
  university_id: string;
  academic_year_id: string;
  code: string;
  label: string;
  niveau: string;
  is_active: boolean;
  created_at: string;
}

export interface UniteEnseignement {
  id: string;
  filiere_id: string;
  code: string;
  label: string;
  semestre: 1 | 2;
  coefficient_total: number;
  order_index: number;
}

export interface Matiere {
  id: string;
  ue_id: string;
  filiere_id: string;
  code: string;
  label: string;
  coefficient: number;
  has_cc: boolean;
  has_ds: boolean;
  note_eliminatoire: number;
  order_index: number;
}

export interface Student {
  id: string;
  university_id: string;
  filiere_id: string;
  matricule: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  access_code: string;
  is_active: boolean;
  created_at: string;
}

export interface SessionExamen {
  id: string;
  university_id: string;
  filiere_id: string;
  academic_year_id: string;
  label: string;
  type: SessionType;
  semestre: 1 | 2;
  status: SessionStatus;
  is_published: boolean;
  published_at: string | null;
  public_link_enabled: boolean;
  public_link_token: string | null;
  public_link_expires_at: string | null;
  started_at: string | null;
  ended_at: string | null;
  created_at: string;
}

export interface Result {
  id: string;
  session_id: string;
  student_id: string;
  matiere_id: string;
  cc: number | null;
  ds: number | null;
  moy: number | null;
  statut: ResultStatut;
  rang: number | null;
  mention: string | null;
  imported_at: string;
}

export interface Document {
  id: string;
  student_id: string;
  session_id: string;
  type: DocumentType;
  pdf_url: string;
  qr_token: string;
  generated_at: string;
  download_count: number;
}

export interface ApiKey {
  id: string;
  university_id: string;
  key_hash: string;
  label: string;
  last_used_at: string | null;
  is_active: boolean;
  created_at: string;
}

export interface UniversityAdmin {
  id: string;
  university_id: string;
  user_id: string;
  role: UserRole;
  full_name: string;
  email: string;
  is_active: boolean;
  invited_at: string;
  last_login_at: string | null;
}

export interface SupportTicket {
  id: string;
  university_id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  assigned_to: string | null;
  created_at: string;
  resolved_at: string | null;
}

export interface AuditLog {
  id: string;
  university_id: string | null;
  user_id: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  details: Json;
  ip_address: string | null;
  created_at: string;
}

export interface NotificationLog {
  id: string;
  university_id: string;
  session_id: string;
  channel: NotifChannel;
  recipient: string;
  status: NotifStatus;
  sent_at: string;
}

// Extended types with joins
export interface ResultWithDetails extends Result {
  matiere: Matiere;
  student: Student;
}

export interface SessionWithFiliere extends SessionExamen {
  filiere: Filiere;
  academic_year: AcademicYear;
}

export interface StudentWithFiliere extends Student {
  filiere: Filiere;
}

// Dashboard stats
export interface UniversityStats {
  total_students: number;
  total_sessions: number;
  total_published: number;
  total_filieres: number;
  success_rate: number;
}

export interface SaasStats {
  total_universities: number;
  total_students: number;
  total_pv_published: number;
  mrr: number;
  arr: number;
  new_universities_this_month: number;
}

// Database type (simplified for Supabase client)
export interface Database {
  public: {
    Tables: {
      universities: { Row: University; Insert: Partial<University>; Update: Partial<University> };
      academic_years: { Row: AcademicYear; Insert: Partial<AcademicYear>; Update: Partial<AcademicYear> };
      filieres: { Row: Filiere; Insert: Partial<Filiere>; Update: Partial<Filiere> };
      unites_enseignement: { Row: UniteEnseignement; Insert: Partial<UniteEnseignement>; Update: Partial<UniteEnseignement> };
      matieres: { Row: Matiere; Insert: Partial<Matiere>; Update: Partial<Matiere> };
      students: { Row: Student; Insert: Partial<Student>; Update: Partial<Student> };
      sessions_examen: { Row: SessionExamen; Insert: Partial<SessionExamen>; Update: Partial<SessionExamen> };
      results: { Row: Result; Insert: Partial<Result>; Update: Partial<Result> };
      documents: { Row: Document; Insert: Partial<Document>; Update: Partial<Document> };
      api_keys: { Row: ApiKey; Insert: Partial<ApiKey>; Update: Partial<ApiKey> };
      university_admins: { Row: UniversityAdmin; Insert: Partial<UniversityAdmin>; Update: Partial<UniversityAdmin> };
      support_tickets: { Row: SupportTicket; Insert: Partial<SupportTicket>; Update: Partial<SupportTicket> };
      audit_logs: { Row: AuditLog; Insert: Partial<AuditLog>; Update: Partial<AuditLog> };
      notification_logs: { Row: NotificationLog; Insert: Partial<NotificationLog>; Update: Partial<NotificationLog> };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
