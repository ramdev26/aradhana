import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/supabase/safe";
import { formatWeddingDate } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import { CreateWeddingButton } from "@/features/wizard/create-wedding-button";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const params = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <DashboardShell>
        <div className="border border-beige bg-white/80 p-6">
          <h1 className="font-heading text-3xl text-charcoal">
            Welcome to {siteConfig.name}
          </h1>
          <p className="mt-3 max-w-xl text-charcoal/70">
            Your dashboard is ready. Connect Supabase (
            <code className="text-champagne">NEXT_PUBLIC_SUPABASE_URL</code> /{" "}
            <code className="text-champagne">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
            , or Marketplace{" "}
            <code className="text-champagne">NEXT_PUBLIC_STORAGE_*</code>{" "}
            equivalents) to create real wedding projects and save progress.
          </p>
          <Link
            href="/explore"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 bg-champagne text-white hover:bg-champagne/90",
            )}
          >
            Browse designs
          </Link>
        </div>
      </DashboardShell>
    );
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/dashboard");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const { data: weddings } = await supabase
    .from("weddings")
    .select("*, invitation_templates(name, slug)")
    .eq("owner_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <DashboardShell>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl text-charcoal sm:text-4xl">
            Hello{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}
          </h1>
          <p className="mt-2 text-charcoal/70">
            Your wedding invitations — simple, beautiful, ready to share.
          </p>
        </div>
        <CreateWeddingButton templateSlug={params.template} />
      </div>

      <div className="mt-10 space-y-4">
        {(weddings ?? []).length === 0 ? (
          <div className="border border-dashed border-beige bg-white/60 p-10 text-center">
            <p className="font-heading text-2xl text-charcoal">
              Start your first invitation
            </p>
            <p className="mt-2 text-charcoal/65">
              Pick a design and we will guide you through each step.
            </p>
            <CreateWeddingButton templateSlug={params.template} className="mt-6" />
          </div>
        ) : (
          (weddings ?? []).map((wedding) => {
            const template = wedding.invitation_templates as
              | { name: string; slug: string }
              | null;
            return (
              <div
                key={wedding.id}
                className="border border-beige bg-white/80 p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs tracking-widest text-champagne uppercase">
                      {wedding.status}
                    </p>
                    <h2 className="mt-1 font-heading text-2xl text-charcoal">
                      {wedding.partner_one_name && wedding.partner_two_name
                        ? `${wedding.partner_one_name} & ${wedding.partner_two_name}`
                        : "Untitled invitation"}
                    </h2>
                    <p className="mt-1 text-sm text-charcoal/65">
                      {wedding.wedding_date
                        ? formatWeddingDate(wedding.wedding_date)
                        : "Date not set"}
                      {template ? ` · ${template.name}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/wizard/${wedding.id}`}
                      className={cn(
                        buttonVariants(),
                        "bg-champagne text-white hover:bg-champagne/90",
                      )}
                    >
                      Continue editing
                    </Link>
                    {wedding.status === "published" && (
                      <Link
                        href={`/invite/${wedding.slug}`}
                        className={cn(buttonVariants({ variant: "outline" }))}
                      >
                        View invitation
                      </Link>
                    )}
                    <Link
                      href={`/dashboard/weddings/${wedding.id}/rsvps`}
                      className={cn(buttonVariants({ variant: "ghost" }))}
                    >
                      RSVPs
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </DashboardShell>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-stationery">
      <header className="border-b border-beige bg-ivory/90">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/dashboard"
            className="font-heading text-xl font-semibold text-charcoal"
          >
            {siteConfig.name}
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/explore" className="text-charcoal/70 hover:text-champagne">
              Designs
            </Link>
            <Link href="/" className="text-charcoal/70 hover:text-champagne">
              Home
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">{children}</main>
    </div>
  );
}
