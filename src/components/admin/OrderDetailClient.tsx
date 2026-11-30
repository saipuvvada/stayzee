"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  History,
  IndianRupee,
  Loader2,
  Lock,
  MessageSquarePlus,
  Plus,
  Save,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import type {
  Order,
  OrderNote,
  OrderStatus,
  OrderStatusHistory,
  Payment,
  PaymentMethod,
  PaymentType,
} from "@/types/database";
import {
  ORDER_STATUS_LIST,
  ORDER_STATUS_META,
  PAYMENT_METHOD_LABELS,
  PAYMENT_TYPE_LABELS,
} from "@/lib/constants";
import { formatDate, formatDateTime, formatINR } from "@/lib/format";
import { OrderStatusBadge } from "@/components/admin/StatusBadge";

interface OrderDetailClientProps {
  initialOrder: Order;
  initialPayments: Payment[];
  initialNotes: OrderNote[];
  initialHistory: OrderStatusHistory[];
}

export function OrderDetailClient({
  initialOrder,
  initialPayments,
  initialNotes,
  initialHistory,
}: OrderDetailClientProps) {
  const router = useRouter();
  const [order, setOrder] = useState<Order>(initialOrder);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [notes, setNotes] = useState<OrderNote[]>(initialNotes);
  const [history, setHistory] = useState<OrderStatusHistory[]>(initialHistory);

  // Project Management State
  const [status, setStatus] = useState<OrderStatus>(initialOrder.status);
  const [previewUrl, setPreviewUrl] = useState(initialOrder.preview_url ?? "");
  const [deliveryDate, setDeliveryDate] = useState(
    initialOrder.estimated_delivery_date ?? ""
  );
  const [quotedAmount, setQuotedAmount] = useState(
    String(initialOrder.total_amount ?? 0)
  );
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState<string | null>(null);

  // Notes State
  const [noteText, setNoteText] = useState("");
  const [isCustomerVisible, setIsCustomerVisible] = useState(false);
  const [savingNote, setSavingNote] = useState(false);

  // Manual Payment State
  const [payAmount, setPayAmount] = useState("");
  const [payType, setPayType] = useState<PaymentType>("advance");
  const [payMethod, setPayMethod] = useState<PaymentMethod>("upi");
  const [payDate, setPayDate] = useState(new Date().toISOString().slice(0, 10));
  const [payRef, setPayRef] = useState("");
  const [payNotes, setPayNotes] = useState("");
  const [savingPayment, setSavingPayment] = useState(false);
  const [paymentFeedback, setPaymentFeedback] = useState<string | null>(null);

  const totalRecordedPayments = useMemo(
    () =>
      payments.reduce(
        (sum, p) =>
          p.payment_type === "refund" ? sum - Number(p.amount) : sum + Number(p.amount),
        0
      ),
    [payments]
  );

  const remainingBalance = Math.max(
    0,
    Number(order.total_amount || 0) - Math.max(0, totalRecordedPayments)
  );

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    setSavingOrder(true);
    setOrderFeedback(null);

    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          preview_url: previewUrl.trim() || null,
          estimated_delivery_date: deliveryDate || null,
          total_amount: Number(quotedAmount) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderFeedback(`Error: ${data.error}`);
      } else {
        setOrder((prev) => ({ ...prev, ...data.order }));
        if (data.order.status !== order.status) {
          setHistory((prev) => [
            {
              id: `local-${Date.now()}`,
              order_id: order.id,
              previous_status: order.status,
              new_status: data.order.status,
              changed_by: null,
              created_at: new Date().toISOString(),
            },
            ...prev,
          ]);
        }
        setOrderFeedback("Project details saved to Supabase.");
        router.refresh();
      }
    } catch {
      setOrderFeedback("Network error saving order updates.");
    } finally {
      setSavingOrder(false);
    }
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSavingNote(true);

    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          note: noteText.trim(),
          is_customer_visible: isCustomerVisible,
        }),
      });
      const data = await res.json();
      if (res.ok && data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setNoteText("");
      }
    } finally {
      setSavingNote(false);
    }
  }

  async function handleRecordPayment(e: React.FormEvent) {
    e.preventDefault();
    const numericAmount = Number(payAmount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setPaymentFeedback("Error: Enter a valid payment amount greater than 0.");
      return;
    }

    setSavingPayment(true);
    setPaymentFeedback(null);

    try {
      const res = await fetch(`/api/admin/orders/${order.id}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: numericAmount,
          payment_type: payType,
          payment_method: payMethod,
          payment_date: payDate,
          transaction_reference: payRef.trim(),
          notes: payNotes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPaymentFeedback(`Error: ${data.error}`);
      } else {
        setPayments((prev) => [data.payment, ...prev]);
        if (data.orderTotals) {
          setOrder((prev) => ({
            ...prev,
            total_amount: data.orderTotals.total_amount,
            advance_amount: data.orderTotals.advance_amount,
            balance_amount: data.orderTotals.balance_amount,
          }));
        }
        setPayAmount("");
        setPayRef("");
        setPayNotes("");
        setPaymentFeedback(
          "Manual payment recorded. Order balance recalculated automatically."
        );
        router.refresh();
      }
    } catch {
      setPaymentFeedback("Network error recording payment.");
    } finally {
      setSavingPayment(false);
    }
  }

  async function handleDeletePayment(paymentId: string) {
    const res = await fetch(
      `/api/admin/orders/${order.id}/payments?paymentId=${encodeURIComponent(
        paymentId
      )}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok) {
      setPayments((prev) => prev.filter((p) => p.id !== paymentId));
      if (data.orderTotals) {
        setOrder((prev) => ({
          ...prev,
          total_amount: data.orderTotals.total_amount,
          advance_amount: data.orderTotals.advance_amount,
          balance_amount: data.orderTotals.balance_amount,
        }));
      }
      router.refresh();
    }
  }

  const biz = order.business_details;
  const fac = order.facilities;
  const req = order.requirements;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/orders"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Orders
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl font-bold text-slate-900">
              {order.order_number}
            </h1>
            <OrderStatusBadge status={order.status} />
            {order.is_sample && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                SAMPLE RECORD
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {order.pg_name} • Submitted {formatDateTime(order.created_at)}
          </p>
        </div>

        {order.preview_url && (
          <a
            href={order.preview_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            Open Preview Site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left 7 columns: Customer Info, Project Info, Property Details, Notes */}
        <div className="space-y-6 lg:col-span-7">
          {/* Customer Information */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Customer Information
            </h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Owner / Contact Name</dt>
                <dd className="font-semibold text-slate-900">
                  {biz?.owner_name || order.customer?.name || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Business / PG Name</dt>
                <dd className="font-semibold text-slate-900">{order.pg_name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Phone / WhatsApp</dt>
                <dd className="font-semibold text-slate-900">
                  {biz?.contact_number || order.customer?.phone || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="font-semibold text-slate-900">
                  {biz?.email || order.customer?.email || "—"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Full Address</dt>
                <dd className="font-medium text-slate-800">
                  {biz?.full_address || order.customer?.address || "—"}
                  {biz?.city ? ` (${biz.city})` : ""}
                </dd>
              </div>
            </dl>
          </div>

          {/* Project Information */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Project & Website Requirements
            </h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Selected Template</dt>
                <dd className="font-semibold text-slate-900">
                  {order.template?.name ?? "Custom / Unassigned"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Selected Package</dt>
                <dd className="font-semibold text-slate-900">
                  {order.package?.name ?? "Custom"}{" "}
                  {order.package ? `(${formatINR(order.package.price)})` : ""}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Preferred Domain</dt>
                <dd className="font-mono text-xs font-semibold text-slate-800">
                  {biz?.preferred_domain || "Not specified"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Accommodation & Scale</dt>
                <dd className="font-medium text-slate-800">
                  {biz?.accommodation_type || "Co-ed"} •{" "}
                  {biz?.property_count || 1} property • {fac?.room_count || "—"} rooms
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Requested Pages</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {(req?.required_pages ?? []).map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {p}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Requested Features</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {(req?.required_features ?? []).map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                    >
                      {f}
                    </span>
                  ))}
                </dd>
              </div>
              {req?.custom_requirements && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">Customization Notes</dt>
                  <dd className="mt-1 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    {req.custom_requirements}
                  </dd>
                </div>
              )}
            </dl>

            {/* Property Facilities */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Property Facilities & Images
              </h3>
              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                <p><span className="text-slate-500">Pricing:</span> <strong>{fac?.pricing || "—"}</strong></p>
                <p><span className="text-slate-500">Room Types:</span> <strong>{(fac?.room_types ?? []).join(", ") || "—"}</strong></p>
                <p><span className="text-slate-500">Food:</span> {fac?.food_facilities || "—"}</p>
                <p><span className="text-slate-500">Wi-Fi:</span> {fac?.wifi || "—"}</p>
                <p><span className="text-slate-500">Laundry:</span> {fac?.laundry || "—"}</p>
                <p><span className="text-slate-500">Security:</span> {fac?.security || "—"}</p>
                <p><span className="text-slate-500">Parking:</span> {fac?.parking || "—"}</p>
                <p><span className="text-slate-500">Housekeeping:</span> {fac?.housekeeping || "—"}</p>
              </div>
              {fac?.property_description && (
                <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                  {fac.property_description}
                </p>
              )}
              {(fac?.uploaded_images?.length ?? 0) > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {fac.uploaded_images!.map((img) => (
                    <a
                      key={img}
                      href={img}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overflow-hidden rounded-lg border border-slate-200"
                    >
                      <img src={img} alt="Property" className="h-20 w-full object-cover" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Notes Section */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Internal & Customer-Facing Notes
            </h2>
            <form onSubmit={handleAddNote} className="mt-4 space-y-3">
              <textarea
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write a project update, design note, or client instruction..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs outline-none focus:border-indigo-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
                  <input
                    type="checkbox"
                    checked={isCustomerVisible}
                    onChange={(e) => setIsCustomerVisible(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  Customer-visible note (otherwise Internal Admin Note)
                </label>
                <button
                  type="submit"
                  disabled={savingNote || !noteText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-50"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  Add Note
                </button>
              </div>
            </form>

            <div className="mt-5 space-y-2.5">
              {notes.length === 0 ? (
                <p className="text-xs text-slate-400">No notes added yet.</p>
              ) : (
                notes.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl border p-3 text-xs ${
                      n.is_customer_visible
                        ? "border-indigo-200 bg-indigo-50/50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          n.is_customer_visible
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {n.is_customer_visible ? "Customer Visible" : "Internal Only"}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {formatDateTime(n.created_at)}
                      </span>
                    </div>
                    <p className="mt-2 text-slate-800">{n.note}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right 5 columns: Project Management, Manual Payment Tracking, Status History */}
        <div className="space-y-6 lg:col-span-5">
          {/* Project Management Form */}
          <form
            onSubmit={handleSaveProject}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Project Management
            </h2>

            {orderFeedback && (
              <div
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  orderFeedback.startsWith("Error")
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                }`}
              >
                {orderFeedback}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Order Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 outline-none focus:border-indigo-500"
              >
                {ORDER_STATUS_LIST.map((st) => (
                  <option key={st} value={st}>
                    {ORDER_STATUS_META[st].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Quoted Project Price (INR)
              </label>
              <div className="relative">
                <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min={0}
                  value={quotedAmount}
                  onChange={(e) => setQuotedAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-xs font-semibold outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Preview Website URL
              </label>
              <input
                type="url"
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
                placeholder="https://preview.stayzee.in/your-pg"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Estimated Delivery Date
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2 pl-8 pr-3 text-xs outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingOrder}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {savingOrder ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Save Project Changes
            </button>
          </form>

          {/* Manual Payment Tracking Module */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Manual Payment Tracking
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Manually recorded ledger — no payment gateway connected.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                <Lock className="h-3 w-3" />
                Manual Only
              </span>
            </div>

            {/* Balance Summary */}
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-500">
                  Quoted
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  {formatINR(order.total_amount)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-500">
                  Recorded Paid
                </p>
                <p className="mt-0.5 text-sm font-bold text-emerald-700">
                  {formatINR(totalRecordedPayments)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase text-slate-500">
                  Remaining
                </p>
                <p className="mt-0.5 text-sm font-bold text-amber-700">
                  {formatINR(remainingBalance)}
                </p>
              </div>
            </div>

            {paymentFeedback && (
              <div
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  paymentFeedback.startsWith("Error")
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                }`}
              >
                {paymentFeedback}
              </div>
            )}

            {/* Record Manual Payment Form */}
            <form onSubmit={handleRecordPayment} className="space-y-3 border-t border-slate-100 pt-4">
              <p className="text-xs font-bold text-slate-800">
                Record New Manual Payment
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                    Amount (INR) *
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="e.g. 7500"
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                    Payment Type
                  </label>
                  <select
                    value={payType}
                    onChange={(e) => setPayType(e.target.value as PaymentType)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  >
                    {Object.entries(PAYMENT_TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                    Method
                  </label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  >
                    {Object.entries(PAYMENT_METHOD_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                    Payment Date
                  </label>
                  <input
                    type="date"
                    value={payDate}
                    onChange={(e) => setPayDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <input
                type="text"
                value={payRef}
                onChange={(e) => setPayRef(e.target.value)}
                placeholder="Transaction Reference / UTR / Receipt #"
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-indigo-500"
              />
              <input
                type="text"
                value={payNotes}
                onChange={(e) => setPayNotes(e.target.value)}
                placeholder="Internal payment notes (optional)"
                className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                disabled={savingPayment}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
              >
                <Plus className="h-3.5 w-3.5" />
                Record Manual Payment
              </button>
            </form>

            {/* Payment Ledger History */}
            <div className="border-t border-slate-100 pt-4">
              <p className="mb-2 text-xs font-bold text-slate-800">
                Payment History ({payments.length})
              </p>
              {payments.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No payments recorded for this order yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {payments.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">
                            {formatINR(p.amount)}
                          </span>
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-700">
                            {p.payment_type}
                          </span>
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                            Manually Recorded
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600">
                          {PAYMENT_METHOD_LABELS[p.payment_method]} •{" "}
                          {formatDate(p.payment_date)}
                          {p.transaction_reference ? ` • Ref: ${p.transaction_reference}` : ""}
                        </p>
                        {p.notes && (
                          <p className="mt-0.5 text-[11px] text-slate-500">{p.notes}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeletePayment(p.id)}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title="Remove payment entry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-500">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>
                  Gateway verification is inactive in this phase. Schema retains{" "}
                  <code className="font-mono">payment_source</code>,{" "}
                  <code className="font-mono">gateway_order_id</code>, and{" "}
                  <code className="font-mono">gateway_payment_id</code> for future
                  Razorpay integration.
                </span>
              </div>
            </div>
          </div>

          {/* Status History Timeline */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-slate-500" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Status History
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {history.length === 0 ? (
                <p className="text-xs text-slate-400">No status changes logged yet.</p>
              ) : (
                history.map((h) => (
                  <div key={h.id} className="flex items-start gap-2.5 text-xs">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    <div>
                      <p className="font-semibold text-slate-800">
                        {h.previous_status
                          ? `${ORDER_STATUS_META[h.previous_status]?.label ?? h.previous_status} → `
                          : "Created as "}
                        {ORDER_STATUS_META[h.new_status]?.label ?? h.new_status}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {formatDateTime(h.created_at)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
