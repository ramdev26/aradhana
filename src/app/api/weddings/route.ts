import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { coupleSlug } from "@/lib/utils/slug";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    templateSlug?: string;
  };

  let templateId: string | null = null;
  let designSettings = {};

  if (body.templateSlug) {
    const { data: template } = await supabase
      .from("invitation_templates")
      .select("id, default_settings")
      .eq("slug", body.templateSlug)
      .maybeSingle();
    if (template) {
      templateId = template.id;
      designSettings = template.default_settings ?? {};
    }
  }

  const baseSlug = coupleSlug("your", "wedding");
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { data, error } = await supabase
    .from("weddings")
    .insert({
      owner_id: user.id,
      template_id: templateId,
      slug,
      status: "draft",
      wizard_step: 1,
      design_settings: designSettings,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ id: data.id });
}
