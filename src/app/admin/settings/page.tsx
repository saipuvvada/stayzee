import { CheckCircle2, CreditCard, Database, Lock, ShieldCheck } from "lucide-react";
import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { isServerSupabaseConfigured, isServiceRoleConfigured } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { ChangePasswordCard } from "@/components/admin/ChangePasswordCard";
import { formatINR } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [admin, data] = await Promise.all([requireAdminPage(), fetchAdminDataset()]);
  const supabaseReady = isServerSupabaseConfigured();
  const serviceRoleReady = isServiceRoleConfigured();

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Platform Settings & Readiness
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            System configuration, security posture, and future payment gateway readiness.
          </p>
        </div>

        <ChangePasswordCard adminEmail={admin.email} />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Database & Auth Status */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <Database className="h-5 w-5 text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900">
                Supabase Connection & Security
              </h2>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3">
                <span className="font-medium text-slate-700">Public Supabase Auth</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {supabaseReady ? "Configured" : "Pending"}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3">
                <span className="font-medium text-slate-700">Server Service Role (Orders API)</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {serviceRoleReady ? "Configured (Server-Only)" : "Pending"}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3">
                <span className="font-medium text-slate-700">Public Admin Signup</span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <Lock className="h-3.5 w-3.5" />
                  Disabled (Invite / SQL Only)
                </span>
              </div>
            </div>
          </div>

          {/* Future Payment Integration Readiness */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-amber-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Payment Architecture Status
                </h2>
              </div>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                Manual Mode Active
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Online checkout and payment gateways (Razorpay) are intentionally
              disabled in this phase. All payments are manually recorded by admins
              via UPI, bank transfer, or cash inside each Order Detail page.
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1.5">
              <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Phase 2 Razorpay Readiness Built-In
              </p>
              <p className="text-slate-600">
                The <code className="font-mono">payments</code> table already includes{" "}
                <code className="font-mono">payment_source</code>,{" "}
                <code className="font-mono">gateway_order_id</code>,{" "}
                <code className="font-mono">gateway_payment_id</code>, and{" "}
                <code className="font-mono">is_verified_by_gateway</code> so future
                checkout integration requires zero schema restructuring.
              </p>
            </div>
          </div>
        </div>

        {/* Active Packages Reference */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Active Service Packages
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {data.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{pkg.name}</span>
                  <span className="font-bold text-indigo-600">{formatINR(pkg.price)}</span>
                </div>
                <p className="mt-1.5 text-slate-600">{pkg.description}</p>
                <p className="mt-2 text-[11px] font-semibold text-slate-500">
                  Delivery SLA: {pkg.delivery_days} days
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
