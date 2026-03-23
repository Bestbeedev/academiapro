import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

// Validate API key from Authorization header
async function validateApiKey(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return { valid: false, university_id: null };
  }

  const key = authHeader.slice(7);
  const supabase = await createAdminClient();

  // Hash the key and look it up
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const keyHash = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

  const { data: apiKey } = await supabase
    .from("api_keys")
    .select("university_id, is_active")
    .eq("key_hash", keyHash)
    .single();

  if (!apiKey?.is_active) {
    return { valid: false, university_id: null };
  }

  // Update last_used_at
  await supabase
    .from("api_keys")
    .update({ last_used_at: new Date().toISOString() })
    .eq("key_hash", keyHash);

  return { valid: true, university_id: apiKey.university_id };
}

// GET /api/v1/results/[matricule]
export async function GET(
  request: NextRequest,
  { params }: { params: { matricule: string } }
) {
  const { valid, university_id } = await validateApiKey(request);
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized — invalid or missing API key" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  try {
    const supabase = await createAdminClient();

    // Get student
    const { data: student, error: studentError } = await supabase
      .from("students")
      .select("id, matricule, full_name, filiere_id")
      .eq("university_id", university_id)
      .eq("matricule", params.matricule)
      .single();

    if (studentError || !student) {
      return NextResponse.json({ error: `Student with matricule ${params.matricule} not found` }, { status: 404 });
    }

    // Get results
    let query = supabase
      .from("results")
      .select(`
        id, cc, ds, moy, statut, rang, mention, imported_at,
        matiere:matieres(id, code, label, coefficient, note_eliminatoire),
        session:sessions_examen(id, label, type, semestre, is_published, published_at)
      `)
      .eq("student_id", student.id);

    if (sessionId) {
      query = query.eq("session_id", sessionId);
    }

    const { data: results } = await query;

    return NextResponse.json({
      student: {
        matricule: student.matricule,
        full_name: student.full_name,
      },
      results: results ?? [],
      total: results?.length ?? 0,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/v1/results/import
export async function POST(request: NextRequest) {
  const { valid, university_id } = await validateApiKey(request);
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { session_id, results } = body;

    if (!session_id || !Array.isArray(results)) {
      return NextResponse.json(
        { error: "Missing required fields: session_id (string) and results (array)" },
        { status: 400 }
      );
    }

    const supabase = await createAdminClient();

    // Verify session belongs to university
    const { data: session } = await supabase
      .from("sessions_examen")
      .select("id, filiere_id")
      .eq("id", session_id)
      .eq("university_id", university_id)
      .single();

    if (!session) {
      return NextResponse.json({ error: "Session not found or does not belong to your university" }, { status: 404 });
    }

    const importedAt = new Date().toISOString();
    const inserted: unknown[] = [];
    const errors: Array<{ row: number; matricule: string; error: string }> = [];

    for (let i = 0; i < results.length; i++) {
      const row = results[i];
      const { matricule, code_matiere, cc, ds, moy, statut, rang, mention } = row;

      if (!matricule || !code_matiere || moy === undefined || !statut) {
        errors.push({ row: i + 1, matricule, error: "Missing required fields (matricule, code_matiere, moy, statut)" });
        continue;
      }

      // Validate student
      const { data: student } = await supabase
        .from("students")
        .select("id")
        .eq("university_id", university_id)
        .eq("matricule", matricule)
        .single();

      if (!student) {
        errors.push({ row: i + 1, matricule, error: `Student with matricule ${matricule} not found` });
        continue;
      }

      // Validate matiere
      const { data: matiere } = await supabase
        .from("matieres")
        .select("id")
        .eq("filiere_id", session.filiere_id)
        .eq("code", code_matiere)
        .single();

      if (!matiere) {
        errors.push({ row: i + 1, matricule, error: `Matiere with code ${code_matiere} not found in this filiere` });
        continue;
      }

      // Validate statut
      const validStatuts = ["admis", "ajourné", "absent", "dispensé"];
      if (!validStatuts.includes(statut)) {
        errors.push({ row: i + 1, matricule, error: `Invalid statut "${statut}". Must be one of: ${validStatuts.join(", ")}` });
        continue;
      }

      const { data: result, error: insertError } = await supabase
        .from("results")
        .upsert({
          session_id,
          student_id: student.id,
          matiere_id: matiere.id,
          cc: cc ?? null,
          ds: ds ?? null,
          moy: Number(moy),
          statut,
          rang: rang ?? null,
          mention: mention ?? null,
          imported_at: importedAt,
        }, {
          onConflict: "session_id,student_id,matiere_id",
        })
        .select()
        .single();

      if (insertError) {
        errors.push({ row: i + 1, matricule, error: insertError.message });
      } else {
        inserted.push(result);
      }
    }

    // Log audit
    await supabase.from("audit_logs").insert({
      university_id,
      action: "results.imported",
      entity_type: "session",
      entity_id: session_id,
      details: { total: results.length, imported: inserted.length, errors: errors.length },
      ip_address: request.headers.get("x-forwarded-for") ?? "unknown",
    });

    return NextResponse.json({
      success: true,
      imported: inserted.length,
      errors: errors.length,
      total: results.length,
      error_details: errors,
    }, { status: errors.length > 0 && inserted.length === 0 ? 422 : 201 });

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
