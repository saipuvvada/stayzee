"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Package, Template } from "@/types/database";
import { MultiStepOrderForm } from "@/components/order/MultiStepOrderForm";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
  templates: Template[];
  packages: Package[];
  initialTemplateSlug?: string;
  initialPackageSlug?: string;
}

export function OrderModal({
  open,
  onClose,
  templates,
  packages,
  initialTemplateSlug,
  initialPackageSlug,
}: OrderModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:items-center sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 sm:text-xs">
              StaYZee Website Request
            </p>
            <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
              Configure Your PG Website Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-8">
          <MultiStepOrderForm
            templates={templates}
            packages={packages}
            initialTemplateSlug={initialTemplateSlug}
            initialPackageSlug={initialPackageSlug}
          />
        </div>
      </div>
    </div>
  );
}
