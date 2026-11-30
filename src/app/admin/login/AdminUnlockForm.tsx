"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { unlockAdmin, type UnlockState } from "./actions";

interface AdminUnlockFormProps {
  nextPath: string;
  serverError: string | null;
  configured: boolean;
}

const INITIAL_STATE: UnlockState = { error: null };

export function AdminUnlockForm({
  nextPath,
  serverError,
  configured,
}: AdminUnlockFormProps) {
  const [state, formAction, isPending] = useActionState(unlockAdmin, INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);
  const error = state.error ?? serverError;

  return (
    <div className="flex min-h-screen flex-col justify-center bg-navy-950 px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to StaYZee website
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-navy-900 p-6 shadow-2xl sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-indigo-300">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">
                Private admin access
              </h1>
              <p className="text-xs text-slate-400">
                StaYZee business control panel
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-slate-400">
            This area is not linked publicly. Enter your admin password to open
            the dashboard, orders, enquiries and analytics. You will be asked
            again each time you reopen the panel or reload the page.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200"
            >
              {error}
            </div>
          )}

          <form action={formAction} className="mt-6 space-y-4">
            <input type="hidden" name="next" value={nextPath} />

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400"
              >
                Admin password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  required
                  autoFocus
                  autoComplete="current-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-navy-950 px-3.5 py-3 pr-11 text-sm text-white placeholder:text-slate-600 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-slate-300"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending || !configured}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500 disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying…
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Unlock admin panel
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-start gap-2 border-t border-slate-800 pt-4 text-[11px] leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
            Protected by a private password, Supabase Auth and row-level
            security. Public signup is disabled.
          </div>
        </div>
      </div>
    </div>
  );
}
