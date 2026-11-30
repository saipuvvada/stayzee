"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createServerSupabaseClient,
  isServerSupabaseConfigured,
} from "@/lib/supabase/server";
import { createGateToken, GATE_COOKIE } from "@/lib/admin-gate";

export interface UnlockState {
  error: string | null;
}

/**
 * Single-password admin unlock.
 *
 * The panel is intentionally not discoverable from the public site. Instead of a
 * public email + password form we sign in server-side with the configured admin
 * account (ADMIN_EMAIL), so someone must know the private panel password before
 * they can even see which account exists.
 */
export async function unlockAdmin(
  _prevState: UnlockState,
  formData: FormData
): Promise<UnlockState> {
  const password = String(formData.get("password") ?? "");
  const requestedNext = String(formData.get("next") ?? "/admin");

  if (!isServerSupabaseConfigured()) {
    return {
      error:
        "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
    };
  }

  const email = process.env.ADMIN_EMAIL;

  if (!email) {
    return {
      error:
        "ADMIN_EMAIL is not configured in .env.local, so the panel cannot sign in.",
    };
  }

  if (!password) {
    return { error: "Enter your admin password." };
  }

  // Small delay to slow down automated guessing.
  await new Promise((resolve) => setTimeout(resolve, 600));

  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: "Incorrect password. Please try again." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    await supabase.auth.signOut();
    return {
      error:
        "This account exists but is not an admin. Set role = 'admin' in public.profiles.",
    };
  }

  // Issue a one-time, signed unlock token. The middleware consumes it on the
  // first document load, so a reload or a fresh visit asks for the password
  // again even though the Supabase session cookie is still valid.
  const gateToken = await createGateToken();
  if (!gateToken) {
    await supabase.auth.signOut();
    return {
      error:
        "Admin unlock secret is not configured. Set ADMIN_GATE_SECRET or SUPABASE_SERVICE_ROLE_KEY in .env.local.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(GATE_COOKIE, gateToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 120,
  });

  const next = requestedNext.startsWith("/admin") ? requestedNext : "/admin";
  redirect(next);
}
