import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvitationView } from "@/features/templates/invitation-view";
import { RsvpForm } from "@/features/rsvp/rsvp-form";
import { siteConfig } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { TEMPLATE_DEFINITIONS } from "@/config/templates";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isSupabaseConfigured()) {
    return { title: "Invitation" };
  }
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data } = await supabase
    .from("weddings")
    .select("partner_one_name, partner_two_name, invitation_message, status")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!data) return { title: "Invitation" };

  const title = `${data.partner_one_name} & ${data.partner_two_name} — Wedding Invitation`;
  return {
    title,
    description: data.invitation_message ?? siteConfig.description,
    openGraph: {
      title,
      description: data.invitation_message ?? undefined,
      url: `${siteConfig.url}/invite/${slug}`,
    },
  };
}

export default async function InvitePage({ params }: Props) {
  const { slug } = await params;

  if (!isSupabaseConfigured()) {
    const demo = TEMPLATE_DEFINITIONS[0];
    return (
      <InvitationView
        wedding={{
          partner_one_name: "Kasun",
          partner_two_name: "Amaya",
          wedding_date: "2026-12-20",
          ceremony_time: "10:00",
          reception_time: "18:30",
          venue_name: "Cinnamon Grand Colombo",
          venue_address: "Colombo, Sri Lanka",
          invitation_message:
            "Together with their families, joyfully invite you to celebrate their wedding.",
          design_settings: demo.defaultSettings,
        }}
        showRsvpSlot={
          <div className="mx-auto max-w-md text-center text-sm opacity-70">
            RSVP will be available when this invitation is published with
            Supabase connected.
          </div>
        }
      />
    );
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data: wedding } = await supabase
    .from("weddings")
    .select("*, wedding_events(*), invitation_settings(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!wedding) notFound();

  const settings = Array.isArray(wedding.invitation_settings)
    ? wedding.invitation_settings[0]
    : wedding.invitation_settings;

  return (
    <InvitationView
      wedding={wedding}
      events={wedding.wedding_events ?? []}
      showRsvpSlot={
        settings?.rsvp_enabled !== false ? (
          <RsvpForm
            weddingId={wedding.id}
            askGuestCount={settings?.rsvp_guest_count !== false}
            askPhone={settings?.rsvp_phone === true}
            askMessage={settings?.rsvp_message !== false}
          />
        ) : null
      }
    />
  );
}
