import { redirect } from "next/navigation";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

export interface AuthenticatedAdmin {
  userId: string;
  email: string;
  profile: Profile;
}

/**
 * Verifies on the server that the current request has an authenticated Supabase user
 * whose `profiles.role === 'admin'`. Returns null if unauthenticated or unauthorized.
 */
export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  if (!isServerSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, role, created_at")
      .eq("id", user.id)
      .single();

    if (profileError || !profile || profile.role !== "admin") {
      return null;
    }

    return {
      userId: user.id,
      email: user.email ?? "",
      profile: profile as Profile,
    };
  } catch {
    return null;
  }
}

export async function requireAdminPage(): Promise<AuthenticatedAdmin> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}
