import { notFound, redirect } from "next/navigation";
import { WIZARD_STEPS } from "@/features/wizard/steps";
import { WizardStepClient } from "@/features/wizard/wizard-step-client";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export default async function WizardStepPage({
  params,
}: {
  params: Promise<{ id: string; step: string }>;
}) {
  const { id, step } = await params;
  const meta = WIZARD_STEPS.find((s) => s.slug === step);
  if (!meta) notFound();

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
    .select("*, invitation_templates(*), wedding_events(*), invitation_settings(*)")
    .eq("id", id)
    .maybeSingle();

  if (!wedding || wedding.owner_id !== user.id) {
    redirect("/dashboard");
  }

  const { data: templates } = await supabase
    .from("invitation_templates")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  return (
    <WizardStepClient
      step={meta.id}
      stepSlug={meta.slug}
      wedding={wedding}
      templates={templates ?? []}
    />
  );
}
