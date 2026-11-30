"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Search,
  X,
  XCircle,
} from "lucide-react";
import type { Enquiry, EnquiryStatus, Package, Template } from "@/types/database";
import { ENQUIRY_STATUS_META } from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/format";
import { EnquiryStatusBadge } from "@/components/admin/StatusBadge";

interface EnquiriesClientProps {
  initialEnquiries: Enquiry[];
  templates: Template[];
  packages: Package[];
}

export function EnquiriesClient({
  initialEnquiries,
  templates,
  packages,
}: EnquiriesClientProps) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [hideSample, setHideSample] = useState(false);

  // Edit / Follow-up Drawer
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>("new");
  const [followUpDate, setFollowUpDate] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  // Convert to Order Modal
  const [convertTarget, setConvertTarget] = useState<Enquiry | null>(null);
  const [convPgName, setConvPgName] = useState("");
  const [convTemplateId, setConvTemplateId] = useState("");
  const [convPackageId, setConvPackageId] = useState("");
  const [convAmount, setConvAmount] = useState("14999");
  const [converting, setConverting] = useState(false);
  const [convertError, setConvertError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (hideSample && e.is_sample) return false;
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (q) {
        const hay = [
          e.enquiry_code,
          e.pg_name,
          e.city,
          e.message,
          e.customer?.name,
          e.customer?.phone,
          e.customer?.email,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enquiries, statusFilter, search, hideSample]);

  function openFollowUp(enq: Enquiry) {
    setSelected(enq);
    setEditStatus(enq.status);
    setFollowUpDate(enq.follow_up_date ?? "");
    setNotes(enq.notes ?? "");
  }

  async function saveEnquiryUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          follow_up_date: followUpDate || null,
          notes,
        }),
      });
      const data = await res.json();
      if (res.ok && data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === selected.id ? data.enquiry : item))
        );
        setSelected(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function quickStatus(enq: Enquiry, nextStatus: EnquiryStatus) {
    const res = await fetch(`/api/admin/enquiries/${enq.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const data = await res.json();
    if (res.ok && data.enquiry) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enq.id ? data.enquiry : item))
      );
      router.refresh();
    }
  }

  function openConvertModal(enq: Enquiry) {
    setConvertTarget(enq);
    setConvPgName(enq.pg_name || enq.customer?.business_name || "PG Property");
    setConvTemplateId(enq.template_id ?? templates[0]?.id ?? "");
    const pkgId = enq.package_id ?? packages.find((p) => p.is_popular)?.id ?? packages[0]?.id ?? "";
    setConvPackageId(pkgId);
    const pkg = packages.find((p) => p.id === pkgId);
    setConvAmount(String(pkg?.price ?? 14999));
    setConvertError(null);
  }

  async function handleConvert(e: React.FormEvent) {
    e.preventDefault();
    if (!convertTarget) return;
    setConverting(true);
    setConvertError(null);

    try {
      const res = await fetch(`/api/admin/enquiries/${convertTarget.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pg_name: convPgName,
          template_id: convTemplateId || null,
          package_id: convPackageId || null,
          total_amount: Number(convAmount) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setConvertError(data.error ?? "Failed to convert enquiry.");
      } else {
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === convertTarget.id
              ? { ...item, status: "converted", converted_order_id: data.order.id }
              : item
          )
        );
        setConvertTarget(null);
        router.push(`/admin/orders/${data.order.id}`);
      }
    } catch {
      setConvertError("Network error converting enquiry.");
    } finally {
      setConverting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Enquiry Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Follow up on consultation requests, track call dates, and convert qualified enquiries into orders.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={hideSample}
            onChange={(e) => setHideSample(e.target.checked)}
            className="rounded border-slate-300 text-indigo-600"
          />
          Hide Sample Enquiries
        </label>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiry code, customer, city, or message..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "new", "contacted", "qualified", "converted", "lost"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  statusFilter === st
                    ? "bg-navy-900 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {st === "all" ? "All" : ENQUIRY_STATUS_META[st].label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Enquiries List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          No enquiries found matching your filter.
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((enq) => {
            const phoneDigits = (enq.customer?.phone ?? "").replace(/\D/g, "");
            return (
              <div
                key={enq.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-indigo-600">
                        {enq.enquiry_code}
                      </span>
                      <EnquiryStatusBadge status={enq.status} />
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {enq.source}
                      </span>
                      {enq.is_sample && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                          SAMPLE
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {enq.customer?.name ?? "Customer"}{" "}
                        {enq.pg_name ? `• ${enq.pg_name}` : ""}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {enq.customer?.phone} • {enq.customer?.email} •{" "}
                        {enq.city || enq.customer?.city || "—"} • Received{" "}
                        {formatDate(enq.created_at)}
                      </p>
                    </div>

                    <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                      {enq.message}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
                      {enq.template && (
                        <span>
                          Template: <strong className="text-slate-800">{enq.template.name}</strong>
                        </span>
                      )}
                      {enq.package && (
                        <span>
                          Package: <strong className="text-slate-800">{enq.package.name}</strong>
                        </span>
                      )}
                      {enq.follow_up_date && (
                        <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                          <Calendar className="h-3 w-3" />
                          Follow-up: {formatDate(enq.follow_up_date)}
                        </span>
                      )}
                      {enq.notes && (
                        <span>
                          Notes: <strong className="text-slate-700">{enq.notes}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                    <div className="flex flex-wrap gap-2">
                      {phoneDigits && (
                        <a
                          href={`https://wa.me/${phoneDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      )}
                      {enq.status === "new" && (
                        <button
                          type="button"
                          onClick={() => quickStatus(enq, "contacted")}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Mark Contacted
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openFollowUp(enq)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Notes & Follow-up
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {enq.converted_order_id ? (
                        <Link
                          href={`/admin/orders/${enq.converted_order_id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                        >
                          View Converted Order
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        enq.status !== "lost" && (
                          <>
                            <button
                              type="button"
                              onClick={() => openConvertModal(enq)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Convert to Order
                            </button>
                            <button
                              type="button"
                              onClick={() => quickStatus(enq, "lost")}
                              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              Mark Lost
                            </button>
                          </>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Notes & Follow-up Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">
                Update Enquiry {selected.enquiry_code}
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={saveEnquiryUpdate} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                >
                  {(["new", "contacted", "qualified", "lost"] as const).map((s) => (
                    <option key={s} value={s}>
                      {ENQUIRY_STATUS_META[s].label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Internal Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Convert to Order Modal */}
      {convertTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Convert Enquiry to Confirmed Order
                </h2>
                <p className="text-xs text-slate-500">
                  {convertTarget.enquiry_code} • {convertTarget.customer?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConvertTarget(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {convertError && (
              <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {convertError}
              </div>
            )}

            <form onSubmit={handleConvert} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  PG / Business Name *
                </label>
                <input
                  required
                  type="text"
                  value={convPgName}
                  onChange={(e) => setConvPgName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Template
                  </label>
                  <select
                    value={convTemplateId}
                    onChange={(e) => setConvTemplateId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                  >
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Package
                  </label>
                  <select
                    value={convPackageId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setConvPackageId(id);
                      const p = packages.find((pkg) => pkg.id === id);
                      if (p) setConvAmount(String(p.price));
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({formatINR(p.price)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Quoted Project Value (INR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={convAmount}
                  onChange={(e) => setConvAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConvertTarget(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={converting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  {converting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
