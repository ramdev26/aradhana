import Link from "next/link";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { cn } from "@/lib/utils";
import { RsvpExportButton } from "@/features/rsvp/rsvp-export-button";

export default async function RsvpDashboardPage({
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
    .select("id, partner_one_name, partner_two_name, owner_id")
    .eq("id", id)
    .maybeSingle();

  if (!wedding || wedding.owner_id !== user.id) redirect("/dashboard");

  const { data: rsvps } = await supabase
    .from("rsvp_responses")
    .select("*")
    .eq("wedding_id", id)
    .order("created_at", { ascending: false });

  const accepted = (rsvps ?? []).filter((r) => r.status === "accepted");
  const declined = (rsvps ?? []).filter((r) => r.status === "declined");
  const guestTotal = accepted.reduce((sum, r) => sum + (r.guest_count ?? 1), 0);

  return (
    <div className="min-h-full bg-stationery">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link href="/dashboard" className="text-sm text-champagne hover:underline">
          ← Dashboard
        </Link>
        <h1 className="mt-4 font-heading text-3xl text-charcoal">
          RSVPs · {wedding.partner_one_name} & {wedding.partner_two_name}
        </h1>
        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat label="Accepted" value={String(accepted.length)} />
          <Stat label="Declined" value={String(declined.length)} />
          <Stat label="Guests coming" value={String(guestTotal)} />
        </div>
        <div className="mt-6">
          <RsvpExportButton rows={rsvps ?? []} />
        </div>
        <div className="mt-8 divide-y divide-beige border border-beige bg-white/80">
          {(rsvps ?? []).length === 0 ? (
            <p className="p-6 text-sm text-charcoal/65">No RSVPs yet.</p>
          ) : (
            (rsvps ?? []).map((rsvp) => (
              <div
                key={rsvp.id}
                className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-charcoal">{rsvp.guest_name}</p>
                  {rsvp.message && (
                    <p className="mt-1 text-sm text-charcoal/65">{rsvp.message}</p>
                  )}
                </div>
                <div className="text-sm text-charcoal/70">
                  <span
                    className={cn(
                      buttonVariants({ size: "xs", variant: "secondary" }),
                      rsvp.status === "accepted"
                        ? "bg-sage/20 text-charcoal"
                        : "bg-beige text-charcoal",
                    )}
                  >
                    {rsvp.status}
                  </span>
                  <span className="ml-3">{rsvp.guest_count} guest(s)</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-beige bg-white/80 p-4 text-center">
      <p className="font-heading text-3xl text-charcoal">{value}</p>
      <p className="mt-1 text-xs tracking-wide text-charcoal/60 uppercase">
        {label}
      </p>
    </div>
  );
}
