import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { rsvpSchema } from "@/lib/validations/wedding";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 },
    );
  }

  const json = await request.json();
  const parsed = rsvpSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid RSVP" },
      { status: 400 },
    );
  }

  const weddingId = json.wedding_id as string | undefined;
  if (!weddingId) {
    return NextResponse.json({ error: "Missing wedding" }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: wedding } = await supabase
    .from("weddings")
    .select("id, status")
    .eq("id", weddingId)
    .eq("status", "published")
    .maybeSingle();

  if (!wedding) {
    return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
  }

  const { error } = await supabase.from("rsvp_responses").insert({
    wedding_id: weddingId,
    guest_name: parsed.data.guest_name,
    status: parsed.data.status,
    guest_count: parsed.data.guest_count,
    phone: parsed.data.phone || null,
    message: parsed.data.message || null,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
