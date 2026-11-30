import type { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { AdminUnlockForm } from "./AdminUnlockForm";

export const metadata: Metadata = {
  title: "Admin access | StaYZee",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; error?: string; setup?: string }>;
}) {
  const { redirect, error, setup } = await searchParams;

  const serverError =
    error === "unauthorized"
      ? "That session is not authorised for admin access. Unlock again."
      : setup === "missing"
      ? "Supabase keys are missing from .env.local."
      : null;

  return (
    <AdminUnlockForm
      nextPath={redirect && redirect.startsWith("/admin") ? redirect : "/admin"}
      serverError={serverError}
      configured={isSupabaseConfigured()}
    />
  );
}
