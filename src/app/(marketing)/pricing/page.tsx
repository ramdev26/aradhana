import type { Metadata } from "next";
import Link from "next/link";
import { FALLBACK_PLANS } from "@/config/pricing";
import { buttonVariants } from "@/components/ui/button";
import { formatLkr } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/safe";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Aradhana wedding invitation plans in Sri Lankan Rupees (LKR).",
};

async function getPlans() {
  if (!isSupabaseConfigured()) return FALLBACK_PLANS;

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const { data } = await supabase
      .from("pricing_plans")
      .select("*")
      .eq("is_active", true)
      .order("sort_order");

    if (!data?.length) return FALLBACK_PLANS;

    return data.map((plan) => ({
      slug: plan.slug as string,
      name: plan.name as string,
      description: (plan.description as string) ?? "",
      priceLkr: Number(plan.price_lkr),
      features: (plan.features as string[]) ?? [],
      highlighted: plan.slug === "premium",
    }));
  } catch {
    return FALLBACK_PLANS;
  }
}

export default async function PricingPage() {
  const plans = await getPlans();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-4xl font-semibold text-charcoal">
          Aradhana
        </p>
        <h1 className="mt-3 font-heading text-3xl text-charcoal/90">
          Simple pricing in LKR
        </h1>
        <p className="mt-3 text-charcoal/70">
          Choose the plan that fits your celebration. Payments use PayHere when
          configured — we never fake a successful payment.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.slug}
            className={cn(
              "border bg-white/70 p-6",
              plan.highlighted
                ? "border-champagne shadow-[0_0_0_1px_rgba(198,166,107,0.35)]"
                : "border-beige",
            )}
          >
            <h2 className="font-heading text-2xl text-charcoal">{plan.name}</h2>
            <p className="mt-2 text-sm text-charcoal/65">{plan.description}</p>
            <p className="mt-6 font-heading text-4xl text-charcoal">
              {formatLkr(plan.priceLkr)}
            </p>
            <ul className="mt-6 space-y-2 text-sm text-charcoal/75">
              {plan.features.map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 w-full justify-center bg-champagne text-white hover:bg-champagne/90",
              )}
            >
              Get started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
