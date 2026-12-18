/**
 * Resolve Supabase env vars with Vercel Marketplace fallbacks.
 *
 * Prefer standard names; fall back to STORAGE_* / NEXT_PUBLIC_STORAGE_*
 * when the Marketplace Supabase integration is linked.
 */
function firstNonEmpty(...values: Array<string | undefined>): string {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
  }
  return "";
}

export function getSupabaseEnv() {
  const url = firstNonEmpty(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_STORAGE_SUPABASE_URL,
    process.env.STORAGE_SUPABASE_URL,
  );
  const anonKey = firstNonEmpty(
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    process.env.NEXT_PUBLIC_STORAGE_SUPABASE_ANON_KEY,
    process.env.STORAGE_SUPABASE_ANON_KEY,
  );
  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

export function getServiceRoleKey() {
  return firstNonEmpty(
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    process.env.STORAGE_SUPABASE_SERVICE_ROLE_KEY,
  );
}

/** Postgres connection strings from Marketplace (for CLI / migrations). */
export function getPostgresUrl() {
  return firstNonEmpty(
    process.env.POSTGRES_URL,
    process.env.STORAGE_POSTGRES_URL,
    process.env.DATABASE_URL,
  );
}

export function getPostgresUrlNonPooling() {
  return firstNonEmpty(
    process.env.POSTGRES_URL_NON_POOLING,
    process.env.STORAGE_POSTGRES_URL_NON_POOLING,
    process.env.DATABASE_URL,
  );
}

export function assertSupabaseConfigured() {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or Marketplace NEXT_PUBLIC_STORAGE_* / STORAGE_* equivalents).",
    );
  }
}
