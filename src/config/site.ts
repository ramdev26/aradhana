/**
 * Public app origin. Prefer NEXT_PUBLIC_APP_URL.
 * On Vercel, falls back to https://$VERCEL_URL when unset.
 * Production should set NEXT_PUBLIC_APP_URL=https://aradhana-eta.vercel.app
 * (or your custom domain) for correct OG/auth redirects.
 */
function resolveAppUrl() {
  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return `https://${host}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Aradhana",
  tagline: "Your Love Story Deserves a Beautiful Invitation.",
  description:
    "Create your dream wedding invitation online. Choose a beautiful design, personalize your details and share it with everyone you love.",
  url: resolveAppUrl(),
  locale: "en",
  timezone: "Asia/Colombo",
  currency: "LKR",
  supportedLocales: ["en", "si", "ta"] as const,
  nav: [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore Designs" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/faq", label: "FAQ" },
  ],
  social: {
    whatsappShareBase: "https://wa.me/",
  },
} as const;

export type SiteLocale = (typeof siteConfig.supportedLocales)[number];
