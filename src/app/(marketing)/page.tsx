import Link from "next/link";
import { Heart, QrCode, Share2, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TEMPLATE_DEFINITIONS } from "@/config/templates";
import { FALLBACK_PLANS } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { formatLkr } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import { TemplateCard } from "@/components/marketing/template-card";
import { FaqList } from "@/components/marketing/faq-list";

const steps = [
  {
    title: "Choose a design",
    body: "Browse elegant templates made for Sri Lankan weddings.",
  },
  {
    title: "Add your details",
    body: "Names, date, venue, photos, and a heartfelt message — step by step.",
  },
  {
    title: "Publish & share",
    body: "Get a beautiful link and QR code. Share on WhatsApp in one tap.",
  },
];

const benefits = [
  {
    icon: Sparkles,
    title: "Guided & simple",
    body: "No complicated dashboards — just a clear path to your invitation.",
  },
  {
    icon: Share2,
    title: "Made for sharing",
    body: "WhatsApp-ready links and a downloadable QR for printed cards.",
  },
  {
    icon: Heart,
    title: "RSVP built in",
    body: "Guests respond on your invitation. You see everything in one place.",
  },
  {
    icon: QrCode,
    title: "Premium stationery feel",
    body: "Ivory, champagne gold, and calm typography — wedding-ready beauty.",
  },
];

const faqs = [
  {
    q: "How do I create an invitation?",
    a: "Sign up, choose a design, fill in your wedding details step by step, preview, and publish. You will get a link and QR code to share.",
  },
  {
    q: "Can guests RSVP without an account?",
    a: "Yes. Guests open your invitation link and submit their RSVP — no registration needed.",
  },
  {
    q: "What currency do you use?",
    a: "All plans are priced in Sri Lankan Rupees (LKR).",
  },
  {
    q: "Can I edit after publishing?",
    a: "Yes. You can update details anytime from your dashboard and share the same link.",
  },
];

export default function HomePage() {
  const featured = TEMPLATE_DEFINITIONS.slice(0, 3);

  return (
    <div>
      {/* Hero — brand first, one composition */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-champagne/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sage/15 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C6A66B' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:py-20">
          <p className="animate-fade-in font-heading text-5xl font-semibold tracking-tight text-charcoal sm:text-6xl md:text-7xl">
            {siteConfig.name}
          </p>
          <h1 className="animate-fade-up mt-6 max-w-3xl font-heading text-3xl font-medium text-balance text-charcoal/90 sm:text-4xl md:text-5xl">
            {siteConfig.tagline}
          </h1>
          <p
            className="animate-fade-up mt-5 max-w-xl text-lg text-charcoal/70"
            style={{ animationDelay: "120ms" }}
          >
            {siteConfig.description}
          </p>
          <div
            className="animate-fade-up mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "200ms" }}
          >
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-champagne px-6 text-white hover:bg-champagne/90",
              )}
            >
              Create Your Invitation
            </Link>
            <Link
              href="/explore"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-champagne/40 px-6",
              )}
            >
              Explore Designs
            </Link>
          </div>
          <div
            className="animate-soft-scale mt-14 h-px max-w-md bg-gradient-to-r from-transparent via-champagne/60 to-transparent"
            style={{ animationDelay: "280ms" }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-champagne uppercase">
            Featured designs
          </p>
          <h2 className="mt-2 font-heading text-3xl text-charcoal sm:text-4xl">
            Start with a beautiful template
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((template) => (
            <TemplateCard key={template.slug} template={template} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/explore"
            className="text-sm font-medium text-champagne hover:underline"
          >
            View all designs →
          </Link>
        </div>
      </section>

      <section className="border-y border-beige bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-widest text-champagne uppercase">
              How it works
            </p>
            <h2 className="mt-2 font-heading text-3xl text-charcoal sm:text-4xl">
              Three simple steps
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="font-heading text-5xl text-champagne/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-2xl text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-charcoal/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-champagne uppercase">
            Why Aradhana
          </p>
          <h2 className="mt-2 font-heading text-3xl text-charcoal sm:text-4xl">
            Built for couples, not tech experts
          </h2>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {benefits.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-beige text-champagne">
                <item.icon className="size-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 text-charcoal/70">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-beige bg-charcoal text-ivory">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-widest text-champagne uppercase">
              Pricing
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl">
              Simple plans in LKR
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FALLBACK_PLANS.map((plan) => (
              <div
                key={plan.slug}
                className={cn(
                  "border p-6",
                  plan.highlighted
                    ? "border-champagne bg-champagne/10"
                    : "border-white/15",
                )}
              >
                <h3 className="font-heading text-2xl">{plan.name}</h3>
                <p className="mt-2 text-sm text-ivory/70">{plan.description}</p>
                <p className="mt-6 font-heading text-3xl">
                  {formatLkr(plan.priceLkr)}
                </p>
                <ul className="mt-6 space-y-2 text-sm text-ivory/80">
                  {plan.features.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-8 w-full justify-center",
                    plan.highlighted
                      ? "bg-champagne text-white hover:bg-champagne/90"
                      : "bg-ivory text-charcoal hover:bg-ivory/90",
                  )}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-medium tracking-widest text-champagne uppercase">
            FAQ
          </p>
          <h2 className="mt-2 font-heading text-3xl text-charcoal sm:text-4xl">
            Common questions
          </h2>
        </div>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="border-t border-beige bg-white/50">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-heading text-3xl text-charcoal sm:text-4xl">
            Ready to invite everyone you love?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-charcoal/70">
            Create your Aradhana invitation in minutes — beautiful, shareable,
            and made for Sri Lanka.
          </p>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 bg-champagne px-8 text-white hover:bg-champagne/90",
            )}
          >
            Create Your Invitation
          </Link>
        </div>
      </section>
    </div>
  );
}
