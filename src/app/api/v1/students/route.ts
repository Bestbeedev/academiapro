import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

async function validateApiKey(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return { valid: false, university_id: null };

  const key = authHeader.slice(7);
  const supabase = await createAdminClient();

  const encoder = new TextEncoder();
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoder.encode(key));
  const keyHash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");

  const { data: apiKey } = await supabase
    .from("api_keys")
    .select("university_id, is_active")
    .eq("key_hash", keyHash)
    .single();

  if (!apiKey?.is_active) return { valid: false, university_id: null };

  return { valid: true, university_id: apiKey.university_id };
}

// GET /api/v1/students
export async function GET(request: NextRequest) {
  const { valid, university_id } = await validateApiKey(request);
  if (!valid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 200);
  const filiereId = searchParams.get("filiere_id");
  const isActive = searchParams.get("is_active");
  const from = (page - 1) * limit;

  const supabase = await createAdminClient();

  let query = supabase
    .from("students")
    .select("id, matricule, full_name, filiere_id, email, phone, is_active, created_at", { count: "exact" })
    .eq("university_id", university_id)
    .order("full_name")
    .range(from, from + limit - 1);

  if (filiereId) query = query.eq("filiere_id", filiereId);
  if (isActive !== null) query = query.eq("is_active", isActive === "true");

  const { data, count, error } = await query;

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({
    students: data ?? [],
    total: count ?? 0,
    page,
    limit,
    pages: Math.ceil((count ?? 0) / limit),
  });
}

// POST /api/v1/students/import — bulk import
export async function POST(request: NextRequest) {
  const { valid, university_id } = await validateApiKey(request);
  if (!valid) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { students, filiere_id } = body;

  if (!Array.isArray(students) || !filiere_id) {
    return NextResponse.json({ error: "Missing students array or filiere_id" }, { status: 400 });
  }

  const supabase = await createAdminClient();
  const inserted: unknown[] = [];
  const errors: Array<{ index: number; matricule: string; error: string }> = [];

  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    if (!s.matricule || !s.full_name) {
      errors.push({ index: i, matricule: s.matricule ?? "?", error: "matricule and full_name are required" });
      continue;
    }

    // Generate access code
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const access_code = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");

    const { data, error } = await supabase
      .from("students")
      .upsert({
        university_id,
        filiere_id,
        matricule: s.matricule,
        full_name: s.full_name,
        email: s.email ?? null,
        phone: s.phone ?? null,
        access_code,
        is_active: true,
      }, { onConflict: "matricule" })
      .select("id, matricule")
      .single();

    if (error) errors.push({ index: i, matricule: s.matricule, error: error.message });
    else inserted.push(data);
  }

  return NextResponse.json({
    success: true,
    imported: inserted.length,
    errors: errors.length,
    error_details: errors,
  }, { status: 201 });
}
