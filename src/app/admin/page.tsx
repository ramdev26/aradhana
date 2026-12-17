import Link from "next/link";
import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <AdminShell>
        <h1 className="font-heading text-3xl">Admin</h1>
        <p className="mt-3 text-charcoal/70">
          Connect Supabase and set a profile role to <code>admin</code> to use
          this panel.
        </p>
      </AdminShell>
    );
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") redirect("/dashboard");

  const [{ count: users }, { count: weddings }, { count: rsvps }, { count: payments }] =
    await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("weddings").select("*", { count: "exact", head: true }),
      supabase.from("rsvp_responses").select("*", { count: "exact", head: true }),
      supabase.from("payments").select("*", { count: "exact", head: true }),
    ]);

  const { data: plans } = await supabase
    .from("pricing_plans")
    .select("name, price_lkr, is_active")
    .order("sort_order");

  const { data: templates } = await supabase
    .from("invitation_templates")
    .select("name, category, is_active")
    .order("sort_order");

  return (
    <AdminShell>
      <h1 className="font-heading text-3xl text-charcoal">Overview</h1>
      <p className="mt-2 text-charcoal/65">
        Platform administration for {siteConfig.name}.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Users" value={users ?? 0} />
        <Stat label="Weddings" value={weddings ?? 0} />
        <Stat label="RSVPs" value={rsvps ?? 0} />
        <Stat label="Payments" value={payments ?? 0} />
      </div>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-2xl">Pricing plans (LKR)</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {(plans ?? []).map((plan) => (
              <li key={plan.name} className="flex justify-between border-b border-beige py-2">
                <span>
                  {plan.name}{" "}
                  {!plan.is_active && (
                    <span className="text-charcoal/50">(inactive)</span>
                  )}
                </span>
                <span>LKR {Number(plan.price_lkr).toLocaleString("en-LK")}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-2xl">Templates</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {(templates ?? []).map((t) => (
              <li key={t.name} className="flex justify-between border-b border-beige py-2">
                <span>{t.name}</span>
                <span className="text-charcoal/60">{t.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </AdminShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-beige bg-white/80 p-4">
      <p className="font-heading text-3xl">{value}</p>
      <p className="text-xs tracking-wide text-charcoal/60 uppercase">{label}</p>
    </div>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-stationery">
      <header className="border-b border-beige bg-ivory/90">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link href="/admin" className="font-heading text-xl font-semibold">
            {siteConfig.name} Admin
          </Link>
          <Link href="/dashboard" className="text-sm text-charcoal/65 hover:text-champagne">
            Customer dashboard
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
    </div>
  );
}
