import { createClient } from "@supabase/supabase-js";
import { isServiceRoleConfigured } from "@/lib/supabase/server";

/**
 * Server-only Supabase client with Service Role key.
 * NEVER import this file into Client Components or expose SUPABASE_SERVICE_ROLE_KEY.
 */
export function createAdminSupabaseClient() {
  if (!isServiceRoleConfigured()) {
    throw new Error(
      "Supabase server credentials are not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in .env.local."
    );
  }

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
