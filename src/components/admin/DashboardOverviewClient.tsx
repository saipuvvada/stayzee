"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Inbox,
  IndianRupee,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import type { Customer, Enquiry, Order, Package, Payment, Template } from "@/types/database";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/format";
import { OrderStatusBadge } from "@/components/admin/StatusBadge";

interface DashboardOverviewClientProps {
  orders: Order[];
  enquiries: Enquiry[];
  customers: Customer[];
  payments: Payment[];
  templates: Template[];
  packages: Package[];
}

type DatePreset = "today" | "7d" | "30d" | "90d" | "year" | "custom";
type OrdersGranularity = "daily" | "weekly" | "monthly";

const CHART_COLORS = [
  "#4F46E5",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EC4899",
  "#8B5CF6",
  "#14B8A6",
  "#F97316",
  "#64748B",
];

function getPresetBounds(
  preset: DatePreset,
  customStart: string,
  customEnd: string
): { start: Date; end: Date; prevStart: Date; prevEnd: Date } {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  let start = new Date(now);
  if (preset === "today") {
    start.setHours(0, 0, 0, 0);
  } else if (preset === "7d") {
    start.setDate(start.getDate() - 6);
    start.setHours(0, 0, 0, 0);
  } else if (preset === "30d") {
    start.setDate(start.getDate() - 29);
    start.setHours(0, 0, 0, 0);
  } else if (preset === "90d") {
    start.setDate(start.getDate() - 89);
    start.setHours(0, 0, 0, 0);
  } else if (preset === "year") {
    start = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);
  } else {
    start = customStart ? new Date(`${customStart}T00:00:00`) : new Date(now.getFullYear(), 0, 1);
    const parsedEnd = customEnd ? new Date(`${customEnd}T23:59:59`) : end;
    const spanMs = Math.max(86400000, parsedEnd.getTime() - start.getTime());
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(prevEnd.getTime() - spanMs);
    return { start, end: parsedEnd, prevStart, prevEnd };
  }

  const spanMs = Math.max(86400000, end.getTime() - start.getTime());
  const prevEnd = new Date(start.getTime() - 1);
  const prevStart = new Date(prevEnd.getTime() - spanMs);
  return { start, end, prevStart, prevEnd };
}

function calcComparison(current: number, previous: number): {
  label: string;
  direction: "up" | "down" | "neutral";
} {
  if (previous === 0) {
    return {
      label: current > 0 ? "No prior period data" : "No activity",
      direction: "neutral",
    };
  }
  const pct = ((current - previous) / previous) * 100;
  const rounded = Math.abs(pct).toFixed(1);
  if (pct > 0) return { label: `+${rounded}% vs prior period`, direction: "up" };
  if (pct < 0) return { label: `-${rounded}% vs prior period`, direction: "down" };
  return { label: "0% vs prior period", direction: "neutral" };
}

export function DashboardOverviewClient({
  orders,
  enquiries,
  customers,
  payments,
  templates,
  packages,
}: DashboardOverviewClientProps) {
  const [preset, setPreset] = useState<DatePreset>("90d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [granularity, setGranularity] = useState<OrdersGranularity>("weekly");

  const hasRealRecords = useMemo(
    () => orders.some((o) => !o.is_sample) || enquiries.some((e) => !e.is_sample),
    [orders, enquiries]
  );
  const hasSampleRecords = useMemo(
    () => orders.some((o) => o.is_sample) || enquiries.some((e) => e.is_sample),
    [orders, enquiries]
  );

  // Default to Real records if any exist; allow toggling sample preview data explicitly
  const [includeSample, setIncludeSample] = useState<boolean>(!hasRealRecords && hasSampleRecords);

  const scopedOrders = useMemo(
    () => orders.filter((o) => (includeSample ? true : !o.is_sample)),
    [orders, includeSample]
  );
  const scopedEnquiries = useMemo(
    () => enquiries.filter((e) => (includeSample ? true : !e.is_sample)),
    [enquiries, includeSample]
  );
  const scopedCustomers = useMemo(
    () => customers.filter((c) => (includeSample ? true : !c.is_sample)),
    [customers, includeSample]
  );
  const scopedPayments = useMemo(
    () => payments.filter((p) => (includeSample ? true : !p.is_sample)),
    [payments, includeSample]
  );

  const bounds = useMemo(
    () => getPresetBounds(preset, customStart, customEnd),
    [preset, customStart, customEnd]
  );

  const periodOrders = useMemo(
    () =>
      scopedOrders.filter((o) => {
        const t = new Date(o.created_at).getTime();
        return t >= bounds.start.getTime() && t <= bounds.end.getTime();
      }),
    [scopedOrders, bounds]
  );

  const prevOrders = useMemo(
    () =>
      scopedOrders.filter((o) => {
        const t = new Date(o.created_at).getTime();
        return t >= bounds.prevStart.getTime() && t <= bounds.prevEnd.getTime();
      }),
    [scopedOrders, bounds]
  );

  const periodEnquiries = useMemo(
    () =>
      scopedEnquiries.filter((e) => {
        const t = new Date(e.created_at).getTime();
        return t >= bounds.start.getTime() && t <= bounds.end.getTime();
      }),
    [scopedEnquiries, bounds]
  );

  const prevEnquiries = useMemo(
    () =>
      scopedEnquiries.filter((e) => {
        const t = new Date(e.created_at).getTime();
        return t >= bounds.prevStart.getTime() && t <= bounds.prevEnd.getTime();
      }),
    [scopedEnquiries, bounds]
  );

  // 8 KPI Cards (Zero fake numbers)
  const kpis = useMemo(() => {
    const totalOrders = periodOrders.length;
    const prevTotalOrders = prevOrders.length;

    const newEnquiriesCount =
      periodEnquiries.filter((e) => e.status === "new").length +
      periodOrders.filter((o) => o.status === "new_enquiry").length;
    const prevNewEnquiriesCount =
      prevEnquiries.filter((e) => e.status === "new").length +
      prevOrders.filter((o) => o.status === "new_enquiry").length;

    const inDevCount = scopedOrders.filter((o) => o.status === "development").length;
    const completedCount = periodOrders.filter((o) => o.status === "launched").length;
    const prevCompletedCount = prevOrders.filter((o) => o.status === "launched").length;

    const awaitingApprovalCount = scopedOrders.filter(
      (o) => o.status === "preview_ready" || o.status === "awaiting_approval"
    ).length;

    const totalCustomersCount = scopedCustomers.length;

    const nonCancelledPeriod = periodOrders.filter((o) => o.status !== "cancelled");
    const nonCancelledPrev = prevOrders.filter((o) => o.status !== "cancelled");

    const quotedValue = nonCancelledPeriod.reduce(
      (sum, o) => sum + Number(o.total_amount || 0),
      0
    );
    const prevQuotedValue = nonCancelledPrev.reduce(
      (sum, o) => sum + Number(o.total_amount || 0),
      0
    );

    const outstandingBalance = scopedOrders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + Number(o.balance_amount || 0), 0);

    return [
      {
        title: "Total Orders",
        value: totalOrders.toString(),
        comp: calcComparison(totalOrders, prevTotalOrders),
        icon: ShoppingBag,
        color: "text-indigo-600 bg-indigo-50",
      },
      {
        title: "New Enquiries",
        value: newEnquiriesCount.toString(),
        comp: calcComparison(newEnquiriesCount, prevNewEnquiriesCount),
        icon: Inbox,
        color: "text-sky-600 bg-sky-50",
      },
      {
        title: "Orders in Development",
        value: inDevCount.toString(),
        comp: { label: "Active pipeline", direction: "neutral" as const },
        icon: Code2,
        color: "text-violet-600 bg-violet-50",
      },
      {
        title: "Websites Completed",
        value: completedCount.toString(),
        comp: calcComparison(completedCount, prevCompletedCount),
        icon: CheckCircle2,
        color: "text-emerald-600 bg-emerald-50",
      },
      {
        title: "Preview Awaiting Approval",
        value: awaitingApprovalCount.toString(),
        comp: { label: "Needs client review", direction: "neutral" as const },
        icon: Eye,
        color: "text-orange-600 bg-orange-50",
      },
      {
        title: "Total Customers",
        value: totalCustomersCount.toString(),
        comp: { label: "Unique PG clients", direction: "neutral" as const },
        icon: Users,
        color: "text-blue-600 bg-blue-50",
      },
      {
        title: "Total Quoted Value",
        value: formatINR(quotedValue),
        comp: calcComparison(quotedValue, prevQuotedValue),
        icon: IndianRupee,
        color: "text-teal-600 bg-teal-50",
      },
      {
        title: "Outstanding Balance",
        value: formatINR(outstandingBalance),
        comp: { label: "Manual tracking only", direction: "neutral" as const },
        icon: Wallet,
        color: "text-amber-600 bg-amber-50",
      },
    ];
  }, [periodOrders, prevOrders, periodEnquiries, prevEnquiries, scopedOrders, scopedCustomers]);

  // CHART 1: Orders Overview (Daily / Weekly / Monthly)
  const ordersChartData = useMemo(() => {
    const map = new Map<string, { label: string; orders: number; sortKey: number }>();
    periodOrders.forEach((o) => {
      const d = new Date(o.created_at);
      let key = "";
      let label = "";
      let sortKey = 0;

      if (granularity === "daily") {
        key = d.toISOString().slice(0, 10);
        label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
        sortKey = new Date(key).getTime();
      } else if (granularity === "weekly") {
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(d);
        monday.setDate(diff);
        monday.setHours(0, 0, 0, 0);
        key = monday.toISOString().slice(0, 10);
        label = `Wk ${monday.toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}`;
        sortKey = monday.getTime();
      } else {
        key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
        sortKey = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
      }

      const existing = map.get(key) ?? { label, orders: 0, sortKey };
      existing.orders += 1;
      map.set(key, existing);
    });

    return Array.from(map.values()).sort((a, b) => a.sortKey - b.sortKey);
  }, [periodOrders, granularity]);

  // CHART 2: Revenue and Quoted Value (Quoted vs Manually Collected Advance vs Remaining Balance by Month)
  const revenueChartData = useMemo(() => {
    const map = new Map<
      string,
      { month: string; sortKey: number; quoted: number; collected: number; remaining: number }
    >();

    periodOrders
      .filter((o) => o.status !== "cancelled")
      .forEach((o) => {
        const d = new Date(o.created_at);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        const label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
        const row = map.get(key) ?? {
          month: label,
          sortKey: new Date(d.getFullYear(), d.getMonth(), 1).getTime(),
          quoted: 0,
          collected: 0,
          remaining: 0,
        };
        row.quoted += Number(o.total_amount || 0);
        row.remaining += Number(o.balance_amount || 0);
        map.set(key, row);
      });

    scopedPayments.forEach((p) => {
      const d = new Date(p.payment_date || p.created_at);
      if (d.getTime() < bounds.start.getTime() || d.getTime() > bounds.end.getTime()) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      const row = map.get(key) ?? {
        month: label,
        sortKey: new Date(d.getFullYear(), d.getMonth(), 1).getTime(),
        quoted: 0,
        collected: 0,
        remaining: 0,
      };
      row.collected += p.payment_type === "refund" ? -Number(p.amount) : Number(p.amount);
      map.set(key, row);
    });

    return Array.from(map.values()).sort((a, b) => a.sortKey - b.sortKey);
  }, [periodOrders, scopedPayments, bounds]);

  // CHART 3: Popular Templates
  const templateChartData = useMemo(() => {
    const counts = new Map<string, number>();
    periodOrders.forEach((o) => {
      const name =
        o.template?.name ??
        templates.find((t) => t.id === o.template_id)?.name ??
        "Unassigned";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [periodOrders, templates]);

  // CHART 4: Package Distribution
  const packageChartData = useMemo(() => {
    const counts = new Map<string, number>();
    periodOrders.forEach((o) => {
      const name =
        o.package?.name ??
        packages.find((p) => p.id === o.package_id)?.name ??
        "Custom";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, value]) => ({ name, value }));
  }, [periodOrders, packages]);

  // CHART 5: Order Status Distribution
  const statusChartData = useMemo(() => {
    const targetStatuses: Array<keyof typeof ORDER_STATUS_META> = [
      "new_enquiry",
      "order_confirmed",
      "details_required",
      "development",
      "preview_ready",
      "awaiting_approval",
      "ready_to_launch",
      "launched",
      "cancelled",
    ];
    return targetStatuses
      .map((st) => ({
        status: ORDER_STATUS_META[st].shortLabel,
        count: periodOrders.filter((o) => o.status === st).length,
      }))
      .filter((row) => row.count > 0);
  }, [periodOrders]);

  // CHART 6: Customer Acquisition (Enquiries by date & source)
  const acquisitionData = useMemo(() => {
    const dateMap = new Map<string, { date: string; sortKey: number; enquiries: number; orders: number }>();

    periodEnquiries.forEach((e) => {
      const d = new Date(e.created_at);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      const row = dateMap.get(key) ?? { date: label, sortKey: new Date(key).getTime(), enquiries: 0, orders: 0 };
      row.enquiries += 1;
      dateMap.set(key, row);
    });

    periodOrders.forEach((o) => {
      const d = new Date(o.created_at);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      const row = dateMap.get(key) ?? { date: label, sortKey: new Date(key).getTime(), enquiries: 0, orders: 0 };
      row.orders += 1;
      dateMap.set(key, row);
    });

    const sourceMap = new Map<string, number>();
    periodEnquiries.forEach((e) => {
      const s = e.source || "Direct";
      sourceMap.set(s, (sourceMap.get(s) ?? 0) + 1);
    });
    periodOrders.forEach((o) => {
      const s = o.requirements?.acquisition_source || "Direct Website";
      sourceMap.set(s, (sourceMap.get(s) ?? 0) + 1);
    });

    return {
      timeline: Array.from(dateMap.values()).sort((a, b) => a.sortKey - b.sortKey),
      sources: Array.from(sourceMap.entries())
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count),
    };
  }, [periodEnquiries, periodOrders]);

  return (
    <div className="space-y-8">
      {/* Header & Filter Bar */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Business Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Live order pipeline, quoted revenue, and manually recorded
            collections from Supabase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Analytics shortcut */}
          <Link
            href="/admin/analytics"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-500"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Full analytics
          </Link>

          {/* Sample Data Toggle */}
          {hasSampleRecords && (
            <button
              type="button"
              onClick={() => setIncludeSample(!includeSample)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                includeSample
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  includeSample ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              {includeSample ? "Showing Sample + Real Data" : "Real Customer Records Only"}
            </button>
          )}

          {/* Preset Filters */}
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-1">
            {(
              [
                { id: "today", label: "Today" },
                { id: "7d", label: "7D" },
                { id: "30d", label: "30D" },
                { id: "90d", label: "90D" },
                { id: "year", label: "This Year" },
                { id: "custom", label: "Custom" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPreset(opt.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  preset === opt.id
                    ? "bg-navy-900 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {preset === "custom" && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600">From</label>
            <input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600">To</label>
            <input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
            />
          </div>
        </div>
      )}

      {includeSample && (
        <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Preview Mode:</strong> Sample seed records (labelled{" "}
            <code className="font-mono">is_sample = true</code>) are included in
            the charts below. Toggle &ldquo;Real Customer Records Only&rdquo;
            above anytime to isolate live customer orders.
          </span>
        </div>
      )}

      {/* 8 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {kpi.title}
                </p>
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${kpi.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                {kpi.value}
              </p>
              <div className="mt-2 flex items-center gap-1 text-[11px] font-medium">
                {kpi.comp.direction === "up" && (
                  <span className="inline-flex items-center gap-0.5 text-emerald-600">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {kpi.comp.label}
                  </span>
                )}
                {kpi.comp.direction === "down" && (
                  <span className="inline-flex items-center gap-0.5 text-rose-600">
                    <ArrowDownRight className="h-3.5 w-3.5" />
                    {kpi.comp.label}
                  </span>
                )}
                {kpi.comp.direction === "neutral" && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3 w-3" />
                    {kpi.comp.label}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* CHART 1: Orders Overview */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">Orders Overview</h2>
              <p className="text-xs text-slate-500">
                Order requests received across selected timeframe
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {(["daily", "weekly", "monthly"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGranularity(g)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize ${
                    granularity === g
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          {ordersChartData.length === 0 ? (
            <EmptyChartState message="No orders recorded in this date range." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ordersChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Tooltip />
                  <Bar dataKey="orders" name="Orders" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* CHART 2: Revenue and Quoted Value */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Quoted Value vs Manual Collections
              </h2>
              <p className="text-xs text-slate-500">
                Clearly separates quoted project totals from manually recorded payments
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
              Manual Ledger
            </span>
          </div>
          {revenueChartData.length === 0 ? (
            <EmptyChartState message="No revenue or payment records in this date range." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Tooltip
                    formatter={(value: number) => formatINR(value)}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="quoted" name="Quoted Value" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="collected" name="Manually Collected" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="remaining" name="Remaining Balance" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* CHART 3: Popular Templates */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Popular Templates</h2>
            <p className="text-xs text-slate-500">
              Most selected PG website templates by customers
            </p>
          </div>
          {templateChartData.length === 0 ? (
            <EmptyChartState message="No template selections recorded yet." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={templateChartData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={130}
                    tick={{ fontSize: 11, fill: "#334155" }}
                  />
                  <Tooltip />
                  <Bar dataKey="count" name="Orders" fill="#0EA5E9" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* CHART 4: Package Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">Package Distribution</h2>
            <p className="text-xs text-slate-500">
              Starter, Professional, and Premium package mix
            </p>
          </div>
          {packageChartData.length === 0 ? (
            <EmptyChartState message="No package orders recorded yet." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={packageChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={88}
                    paddingAngle={4}
                  >
                    {packageChartData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* CHART 5: Order Status Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Order Status Distribution
            </h2>
            <p className="text-xs text-slate-500">
              Pipeline spread from New Enquiry to Launched
            </p>
          </div>
          {statusChartData.length === 0 ? (
            <EmptyChartState message="No order statuses recorded in this range." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="status" tick={{ fontSize: 10, fill: "#64748B" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Tooltip />
                  <Bar dataKey="count" name="Orders" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* CHART 6: Customer Acquisition */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Customer Acquisition & Sources
              </h2>
              <p className="text-xs text-slate-500">
                Enquiries & website orders over time by channel
              </p>
            </div>
          </div>
          {acquisitionData.timeline.length === 0 ? (
            <EmptyChartState message="No customer acquisition events recorded in this range." />
          ) : (
            <div className="space-y-4">
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={acquisitionData.timeline}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748B" }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="enquiries"
                      name="Enquiries"
                      stroke="#0EA5E9"
                      fill="#E0F2FE"
                    />
                    <Area
                      type="monotone"
                      dataKey="orders"
                      name="Order Requests"
                      stroke="#4F46E5"
                      fill="#E0E7FF"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                {acquisitionData.sources.map((s) => (
                  <span
                    key={s.source}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {s.source}: <strong className="text-slate-900">{s.count}</strong>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders Quick Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Website Orders</h2>
            <p className="text-xs text-slate-500">Latest PG website requests in your workspace</p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View All Orders →
          </Link>
        </div>

        {scopedOrders.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No customer orders recorded yet. New website requests will appear here automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">PG / Customer</th>
                  <th className="px-6 py-3">Template & Package</th>
                  <th className="px-6 py-3">Quoted</th>
                  <th className="px-6 py-3">Remaining</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scopedOrders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-3.5 font-mono font-semibold text-slate-900">
                      <Link href={`/admin/orders/${order.id}`} className="text-indigo-600 hover:underline">
                        {order.order_number}
                      </Link>
                      {order.is_sample && (
                        <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-sans font-semibold text-amber-800">
                          SAMPLE
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-slate-900">{order.pg_name}</p>
                      <p className="text-slate-500">{order.customer?.name ?? "—"}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-slate-800">{order.template?.name ?? "—"}</p>
                      <p className="text-slate-500">{order.package?.name ?? "—"}</p>
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-slate-900">
                      {formatINR(order.total_amount)}
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-amber-700">
                      {formatINR(order.balance_amount)}
                    </td>
                    <td className="px-6 py-3.5">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-3.5 text-slate-500">
                      {formatDate(order.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyChartState({ message }: { message: string }) {
  return (
    <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 text-center text-xs text-slate-500">
      {message}
    </div>
  );
}
