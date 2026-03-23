import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

// GET /api/v1/verify/[token]
// Public endpoint — no API key required — verifies document authenticity
export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  if (!params.token) {
    return NextResponse.json({ error: "Token is required" }, { status: 400 });
  }

  try {
    const supabase = await createAdminClient();

    const { data: document, error } = await supabase
      .from("documents")
      .select(`
        id, type, generated_at, download_count,
        student:students(full_name, matricule),
        session:sessions_examen(label, type, semestre, is_published)
      `)
      .eq("qr_token", params.token)
      .single();

    if (error || !document) {
      return NextResponse.json({
        valid: false,
        error: "Document not found — this QR code is invalid or has been revoked",
      }, { status: 404 });
    }

    // Increment download count
    await supabase
      .from("documents")
      .update({ download_count: (document.download_count ?? 0) + 1 })
      .eq("qr_token", params.token);

    // Partial name for privacy (show first name + last initial)
    const fullName = (document.student as { full_name: string })?.full_name ?? "";
    const nameParts = fullName.split(" ");
    const privateName = nameParts.length > 1
      ? `${nameParts[0]} ${nameParts[1][0]}.`
      : nameParts[0];

    return NextResponse.json({
      valid: true,
      document: {
        type: document.type,
        generated_at: document.generated_at,
        student_name: privateName,
        session: (document.session as { label: string })?.label ?? "",
      },
    });

  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
