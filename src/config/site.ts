export const siteConfig = {
  name: "Aradhana",
  tagline: "Your Love Story Deserves a Beautiful Invitation.",
  description:
    "Create your dream wedding invitation online. Choose a beautiful design, personalize your details and share it with everyone you love.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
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
