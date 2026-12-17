export type UserRole = "customer" | "admin";
export type WeddingStatus = "draft" | "published" | "unpublished" | "archived";
export type RsvpStatus = "accepted" | "declined";
export type PaymentStatus = "pending" | "success" | "failed" | "refunded";
export type EventType =
  | "poruwa"
  | "homecoming"
  | "reception"
  | "church"
  | "custom";
export type MessageLocale = "en" | "si" | "ta";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: UserRole;
  locale: MessageLocale;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface InvitationTemplate {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category: string;
  colour_tags: string[];
  preview_image_url: string | null;
  thumbnail_url: string | null;
  is_active: boolean;
  is_premium: boolean;
  sort_order: number;
  default_settings: DesignSettings;
  created_at: string;
  updated_at: string;
}

export interface PricingPlan {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  price_lkr: number;
  features: string[];
  max_photos: number;
  max_events: number;
  rsvp_enabled: boolean;
  custom_slug: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface DesignSettings {
  primaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  headingFont?: string;
  bodyFont?: string;
  coverStyle?: string;
}

export interface Wedding {
  id: string;
  owner_id: string;
  template_id: string | null;
  plan_id: string | null;
  slug: string;
  status: WeddingStatus;
  wizard_step: number;
  partner_one_name: string | null;
  partner_two_name: string | null;
  partner_one_parents: string | null;
  partner_two_parents: string | null;
  cover_photo_url: string | null;
  wedding_date: string | null;
  ceremony_time: string | null;
  reception_time: string | null;
  venue_name: string | null;
  venue_address: string | null;
  maps_url: string | null;
  invitation_message: string | null;
  message_locale: MessageLocale;
  design_settings: DesignSettings;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface WeddingEvent {
  id: string;
  wedding_id: string;
  event_type: EventType;
  title: string;
  event_date: string | null;
  event_time: string | null;
  venue_name: string | null;
  venue_address: string | null;
  maps_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface WeddingPhoto {
  id: string;
  wedding_id: string;
  storage_path: string;
  public_url: string;
  caption: string | null;
  is_cover: boolean;
  sort_order: number;
  created_at: string;
}

export interface InvitationSettings {
  wedding_id: string;
  rsvp_enabled: boolean;
  rsvp_guest_count: boolean;
  rsvp_phone: boolean;
  rsvp_message: boolean;
  show_countdown: boolean;
  show_gallery: boolean;
  show_map: boolean;
  updated_at: string;
}

export interface RsvpResponse {
  id: string;
  wedding_id: string;
  guest_name: string;
  status: RsvpStatus;
  guest_count: number;
  phone: string | null;
  message: string | null;
  created_at: string;
}

export interface Payment {
  id: string;
  wedding_id: string;
  owner_id: string;
  plan_id: string;
  amount_lkr: number;
  currency: string;
  status: PaymentStatus;
  provider: "payhere" | "dev";
  provider_payment_id: string | null;
  idempotency_key: string;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface WeddingWithRelations extends Wedding {
  template?: InvitationTemplate | null;
  events?: WeddingEvent[];
  photos?: WeddingPhoto[];
  settings?: InvitationSettings | null;
}
