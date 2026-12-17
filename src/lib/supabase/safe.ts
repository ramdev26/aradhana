import { getSupabaseEnv } from "./env";

export function isSupabaseConfigured() {
  return getSupabaseEnv().isConfigured;
}

export function isPayHereConfigured() {
  return Boolean(
    process.env.PAYHERE_MERCHANT_ID && process.env.PAYHERE_MERCHANT_SECRET,
  );
}

export function isGoogleAuthEnabled() {
  return process.env.NEXT_PUBLIC_SUPABASE_GOOGLE_ENABLED === "true";
}
