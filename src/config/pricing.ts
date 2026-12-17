export interface FallbackPlan {
  slug: string;
  name: string;
  description: string;
  priceLkr: number;
  features: string[];
  highlighted?: boolean;
}

/** Used when Supabase is not configured yet — mirrors seed data. */
export const FALLBACK_PLANS: FallbackPlan[] = [
  {
    slug: "essential",
    name: "Essential",
    description: "Everything you need for a beautiful digital invitation.",
    priceLkr: 4900,
    features: [
      "1 invitation design",
      "Up to 5 photos",
      "RSVP collection",
      "WhatsApp sharing",
      "QR code",
    ],
  },
  {
    slug: "premium",
    name: "Premium",
    description: "More photos, events, and a custom invitation link.",
    priceLkr: 8900,
    features: [
      "All Essential features",
      "Up to 20 photos",
      "Unlimited events",
      "Custom invitation URL",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    slug: "signature",
    name: "Signature",
    description: "The full Aradhana experience for your celebration.",
    priceLkr: 14900,
    features: [
      "All Premium features",
      "Premium templates",
      "Gallery showcase",
      "CSV RSVP export",
      "Dedicated guidance",
    ],
  },
];
