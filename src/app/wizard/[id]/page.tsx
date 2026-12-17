import { redirect } from "next/navigation";
import { stepPath } from "@/features/wizard/steps";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export default async function WizardIndexPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    redirect("/dashboard");
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: wedding } = await supabase
    .from("weddings")
    .select("wizard_step, owner_id")
    .eq("id", id)
    .maybeSingle();

  if (!wedding || wedding.owner_id !== user.id) {
    redirect("/dashboard");
  }

  redirect(stepPath(id, wedding.wizard_step || 1));
}
