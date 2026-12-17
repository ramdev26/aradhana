import { z } from "zod";

export const coupleInfoSchema = z.object({
  partner_one_name: z.string().min(1, "Partner one name is required"),
  partner_two_name: z.string().min(1, "Partner two name is required"),
  partner_one_parents: z.string().optional(),
  partner_two_parents: z.string().optional(),
});

export const weddingDetailsSchema = z.object({
  wedding_date: z.string().min(1, "Wedding date is required"),
  ceremony_time: z.string().optional(),
  reception_time: z.string().optional(),
  venue_name: z.string().min(1, "Venue name is required"),
  venue_address: z.string().optional(),
  maps_url: z
    .string()
    .url("Enter a valid maps URL")
    .optional()
    .or(z.literal("")),
  invitation_message: z.string().optional(),
});

export const messageSchema = z.object({
  invitation_message: z.string().min(10, "Write a short invitation message"),
  message_locale: z.enum(["en", "si", "ta"]),
});

export const designSettingsSchema = z.object({
  primaryColor: z.string().optional(),
  accentColor: z.string().optional(),
  backgroundColor: z.string().optional(),
  headingFont: z.string().optional(),
  bodyFont: z.string().optional(),
  coverStyle: z.string().optional(),
});

export const rsvpSchema = z.object({
  guest_name: z.string().min(2, "Please enter your name"),
  status: z.enum(["accepted", "declined"]),
  guest_count: z.number().int().min(1).max(20),
  phone: z.string().optional(),
  message: z.string().max(500).optional(),
});

export type CoupleInfoValues = z.infer<typeof coupleInfoSchema>;
export type WeddingDetailsValues = z.infer<typeof weddingDetailsSchema>;
export type MessageValues = z.infer<typeof messageSchema>;
export type RsvpValues = z.infer<typeof rsvpSchema>;
