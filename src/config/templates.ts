import type { DesignSettings } from "@/types/database";

export interface TemplateDefinition {
  slug: string;
  name: string;
  description: string;
  category: string;
  colourTags: string[];
  isPremium: boolean;
  defaultSettings: DesignSettings;
  /** Visual theme key used by the invitation renderer */
  theme:
    | "classic-ivory-gold"
    | "floral-garden"
    | "minimalist-modern"
    | "luxury-black-gold"
    | "sage-green-elegance"
    | "traditional-sri-lankan";
}

export const TEMPLATE_DEFINITIONS: TemplateDefinition[] = [
  {
    slug: "classic-ivory-gold",
    name: "Classic Ivory and Gold",
    description:
      "Timeless ivory stationery with champagne gold accents — elegant and warm.",
    category: "Elegant",
    colourTags: ["ivory", "gold", "cream"],
    isPremium: false,
    theme: "classic-ivory-gold",
    defaultSettings: {
      primaryColor: "#C6A66B",
      accentColor: "#87947B",
      backgroundColor: "#FAF8F3",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "ornate",
    },
  },
  {
    slug: "floral-garden",
    name: "Floral Garden",
    description:
      "Soft botanical borders and romantic florals for a garden celebration.",
    category: "Floral",
    colourTags: ["blush", "sage", "floral"],
    isPremium: false,
    theme: "floral-garden",
    defaultSettings: {
      primaryColor: "#C6A66B",
      accentColor: "#87947B",
      backgroundColor: "#FAF8F3",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "floral",
    },
  },
  {
    slug: "minimalist-modern",
    name: "Minimalist Modern",
    description: "Clean typography, generous space, and a contemporary feel.",
    category: "Minimalist",
    colourTags: ["white", "charcoal", "minimal"],
    isPremium: false,
    theme: "minimalist-modern",
    defaultSettings: {
      primaryColor: "#292725",
      accentColor: "#C6A66B",
      backgroundColor: "#FFFFFF",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "minimal",
    },
  },
  {
    slug: "luxury-black-gold",
    name: "Luxury Black and Gold",
    description: "Dramatic charcoal fields with luminous gold detailing.",
    category: "Luxury",
    colourTags: ["black", "gold", "luxury"],
    isPremium: true,
    theme: "luxury-black-gold",
    defaultSettings: {
      primaryColor: "#C6A66B",
      accentColor: "#EDE5D9",
      backgroundColor: "#292725",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "luxury",
    },
  },
  {
    slug: "sage-green-elegance",
    name: "Sage Green Elegance",
    description: "Calm sage greens with soft ivory — serene and refined.",
    category: "Romantic",
    colourTags: ["sage", "ivory", "green"],
    isPremium: false,
    theme: "sage-green-elegance",
    defaultSettings: {
      primaryColor: "#87947B",
      accentColor: "#C6A66B",
      backgroundColor: "#FAF8F3",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "sage",
    },
  },
  {
    slug: "traditional-sri-lankan",
    name: "Traditional Sri Lankan Inspired",
    description:
      "Motifs and warmth inspired by Sri Lankan wedding traditions.",
    category: "Cultural",
    colourTags: ["gold", "maroon", "traditional"],
    isPremium: false,
    theme: "traditional-sri-lankan",
    defaultSettings: {
      primaryColor: "#C6A66B",
      accentColor: "#8B3A3A",
      backgroundColor: "#FAF8F3",
      headingFont: "Cormorant Garamond",
      bodyFont: "Source Sans 3",
      coverStyle: "traditional",
    },
  },
];

export const TEMPLATE_CATEGORIES = [
  "Elegant",
  "Minimalist",
  "Floral",
  "Traditional",
  "Luxury",
  "Modern",
  "Romantic",
  "Cultural",
] as const;

export function getTemplateBySlug(slug: string) {
  return TEMPLATE_DEFINITIONS.find((t) => t.slug === slug);
}
