import { createClient } from "@supabase/supabase-js";
import { getServiceRoleKey, getSupabaseEnv } from "./env";

/** Server-only Supabase client with service role. Never import in client components. */
export function createAdminClient() {
  const { url, isConfigured } = getSupabaseEnv();
  const serviceRoleKey = getServiceRoleKey();

  if (!isConfigured || !serviceRoleKey) {
    throw new Error(
      "Supabase service role is not configured. Set SUPABASE_SERVICE_ROLE_KEY or Marketplace STORAGE_SUPABASE_SERVICE_ROLE_KEY (server only).",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
