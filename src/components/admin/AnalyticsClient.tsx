"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, TrendingUp } from "lucide-react";
import type { Enquiry, Order, Package, Payment, Template } from "@/types/database";
import { downloadCsv, formatINR } from "@/lib/format";

interface AnalyticsClientProps {
  orders: Order[];
  enquiries: Enquiry[];
  payments: Payment[];
  templates: Template[];
  packages: Package[];
}

export function AnalyticsClient({
  orders,
  enquiries,
  payments,
  templates,
  packages,
}: AnalyticsClientProps) {
  const hasReal = useMemo(
    () => orders.some((o) => !o.is_sample) || enquiries.some((e) => !e.is_sample),
    [orders, enquiries]
  );
  const hasSample = useMemo(
    () => orders.some((o) => o.is_sample) || enquiries.some((e) => e.is_sample),
    [orders, enquiries]
  );
  const [includeSample, setIncludeSample] = useState<boolean>(!hasReal && hasSample);

  const scopedOrders = useMemo(
    () => orders.filter((o) => (includeSample ? true : !o.is_sample)),
    [orders, includeSample]
  );
  const scopedEnquiries = useMemo(
    () => enquiries.filter((e) => (includeSample ? true : !e.is_sample)),
    [enquiries, includeSample]
  );
  const scopedPayments = useMemo(
    () => payments.filter((p) => (includeSample ? true : !p.is_sample)),
    [payments, includeSample]
  );

  const metrics = useMemo(() => {
    const now = new Date();
    const thisMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

    const monthlyEnquiries =
      scopedEnquiries.filter((e) => e.created_at.slice(0, 7) === thisMonthKey).length +
      scopedOrders.filter((o) => o.created_at.slice(0, 7) === thisMonthKey).length;

    const totalEnquiries = scopedEnquiries.length;
    const convertedEnquiries = scopedEnquiries.filter(
      (e) => e.status === "converted" || Boolean(e.converted_order_id)
    ).length;
    const conversionRate =
      totalEnquiries > 0 ? (convertedEnquiries / totalEnquiries) * 100 : 0;

    const activeOrders = scopedOrders.filter((o) => o.status !== "cancelled");
    const totalQuoted = activeOrders.reduce((s, o) => s + Number(o.total_amount || 0), 0);
    const avgQuoted = activeOrders.length > 0 ? totalQuoted / activeOrders.length : 0;

    const completedWebsites = scopedOrders.filter((o) => o.status === "launched").length;
    const cancelledOrders = scopedOrders.filter((o) => o.status === "cancelled").length;
    const cancellationRate =
      scopedOrders.length > 0 ? (cancelledOrders / scopedOrders.length) * 100 : 0;

    const totalManualCollected = scopedPayments.reduce(
      (s, p) => (p.payment_type === "refund" ? s - Number(p.amount) : s + Number(p.amount)),
      0
    );

    return {
      monthlyEnquiries,
      totalEnquiries,
      convertedEnquiries,
      conversionRate,
      avgQuoted,
      completedWebsites,
      cancellationRate,
      totalQuoted,
      totalManualCollected,
    };
  }, [scopedOrders, scopedEnquiries, scopedPayments]);

  const templateRanking = useMemo(() => {
    const map = new Map<string, { name: string; orders: number; quoted: number }>();
    scopedOrders.forEach((o) => {
      const name =
        o.template?.name ??
        templates.find((t) => t.id === o.template_id)?.name ??
        "Unassigned";
      const row = map.get(name) ?? { name, orders: 0, quoted: 0 };
      row.orders += 1;
      if (o.status !== "cancelled") row.quoted += Number(o.total_amount || 0);
      map.set(name, row);
    });
    return Array.from(map.values()).sort((a, b) => b.orders - a.orders);
  }, [scopedOrders, templates]);

  const packagePerformance = useMemo(() => {
    const map = new Map<string, { name: string; orders: number; quoted: number }>();
    scopedOrders.forEach((o) => {
      const name =
        o.package?.name ??
        packages.find((p) => p.id === o.package_id)?.name ??
        "Custom";
      const row = map.get(name) ?? { name, orders: 0, quoted: 0 };
      row.orders += 1;
      if (o.status !== "cancelled") row.quoted += Number(o.total_amount || 0);
      map.set(name, row);
    });
    return Array.from(map.values()).sort((a, b) => b.orders - a.orders);
  }, [scopedOrders, packages]);

  const cityBreakdown = useMemo(() => {
    const map = new Map<string, { city: string; enquiries: number; orders: number; quoted: number }>();
    scopedEnquiries.forEach((e) => {
      const city = (e.city || e.customer?.city || "Unspecified").trim();
      const row = map.get(city) ?? { city, enquiries: 0, orders: 0, quoted: 0 };
      row.enquiries += 1;
      map.set(city, row);
    });
    scopedOrders.forEach((o) => {
      const city = (o.business_details?.city || o.customer?.city || "Unspecified").trim();
      const row = map.get(city) ?? { city, enquiries: 0, orders: 0, quoted: 0 };
      row.orders += 1;
      if (o.status !== "cancelled") row.quoted += Number(o.total_amount || 0);
      map.set(city, row);
    });
    return Array.from(map.values()).sort(
      (a, b) => b.orders + b.enquiries - (a.orders + a.enquiries)
    );
  }, [scopedOrders, scopedEnquiries]);

  const monthlyGrowth = useMemo(() => {
    const map = new Map<
      string,
      {
        monthKey: string;
        month: string;
        orders: number;
        enquiries: number;
        quoted: number;
        collected: number;
      }
    >();

    const touch = (dateStr: string) => {
      const d = new Date(dateStr);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
      if (!map.has(key)) {
        map.set(key, {
          monthKey: key,
          month: label,
          orders: 0,
          enquiries: 0,
          quoted: 0,
          collected: 0,
        });
      }
      return map.get(key)!;
    };

    scopedOrders.forEach((o) => {
      const row = touch(o.created_at);
      row.orders += 1;
      if (o.status !== "cancelled") row.quoted += Number(o.total_amount || 0);
    });

    scopedEnquiries.forEach((e) => {
      const row = touch(e.created_at);
      row.enquiries += 1;
    });

    scopedPayments.forEach((p) => {
      const row = touch(p.payment_date || p.created_at);
      row.collected += p.payment_type === "refund" ? -Number(p.amount) : Number(p.amount);
    });

    return Array.from(map.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
  }, [scopedOrders, scopedEnquiries, scopedPayments]);

  function handleExportCsv() {
    downloadCsv(
      `stayzee-analytics-report-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        "Month",
        "Orders",
        "Enquiries",
        "Quoted Value (INR)",
        "Manually Collected (INR)",
      ],
      monthlyGrowth.map((m) => [
        m.month,
        m.orders,
        m.enquiries,
        m.quoted,
        m.collected,
      ])
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Analytics & Business Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Calculated directly from Supabase orders, enquiries, and manual payment records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasSample && (
            <button
              type="button"
              onClick={() => setIncludeSample(!includeSample)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                includeSample
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {includeSample ? "Includes Sample Seed Data" : "Real Records Only"}
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <Download className="h-3.5 w-3.5" />
            Export Monthly CSV
          </button>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Monthly Enquiries (Current)"
          value={String(metrics.monthlyEnquiries)}
          sub="Enquiries + Orders this month"
        />
        <MetricCard
          label="Enquiry → Order Rate"
          value={`${metrics.conversionRate.toFixed(1)}%`}
          sub={`${metrics.convertedEnquiries} of ${metrics.totalEnquiries} enquiries`}
        />
        <MetricCard
          label="Avg. Quoted Project Value"
          value={formatINR(metrics.avgQuoted)}
          sub={`Total quoted: ${formatINR(metrics.totalQuoted)}`}
        />
        <MetricCard
          label="Completed / Cancellation"
          value={`${metrics.completedWebsites} Live`}
          sub={`Cancellation rate: ${metrics.cancellationRate.toFixed(1)}%`}
        />
      </div>

      {/* Monthly Business Growth & City-wise Enquiries */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Monthly Business Growth
              </h2>
              <p className="text-xs text-slate-500">
                Quoted revenue vs manually recorded payments over time
              </p>
            </div>
            <TrendingUp className="h-4 w-4 text-indigo-600" />
          </div>
          {monthlyGrowth.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-xs text-slate-400">
              No monthly records available yet.
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Tooltip formatter={(val: number) => formatINR(val)} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="quoted" name="Quoted Value" stroke="#4F46E5" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="collected" name="Manual Collected" stroke="#10B981" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">
              City-Wise Enquiries & Orders
            </h2>
            <p className="text-xs text-slate-500">
              Geographic demand across Indian PG hubs
            </p>
          </div>
          {cityBreakdown.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-xs text-slate-400">
              No city data recorded yet.
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityBreakdown.slice(0, 8)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="city" tick={{ fontSize: 11, fill: "#64748B" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="orders" name="Orders" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="enquiries" name="Enquiries" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Tables: Popular Templates, Best Packages, Monthly Report */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Most Popular Templates
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2">Template</th>
                  <th className="py-2">Orders</th>
                  <th className="py-2 text-right">Quoted Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {templateRanking.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-slate-400">
                      No template orders yet.
                    </td>
                  </tr>
                ) : (
                  templateRanking.map((row) => (
                    <tr key={row.name}>
                      <td className="py-2.5 font-semibold text-slate-800">{row.name}</td>
                      <td className="py-2.5">{row.orders}</td>
                      <td className="py-2.5 text-right font-semibold">{formatINR(row.quoted)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Best-Performing Packages
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2">Package</th>
                  <th className="py-2">Selections</th>
                  <th className="py-2 text-right">Quoted Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {packagePerformance.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-slate-400">
                      No package orders yet.
                    </td>
                  </tr>
                ) : (
                  packagePerformance.map((row) => (
                    <tr key={row.name}>
                      <td className="py-2.5 font-semibold text-slate-800">{row.name}</td>
                      <td className="py-2.5">{row.orders}</td>
                      <td className="py-2.5 text-right font-semibold">{formatINR(row.quoted)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Report */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">
          Monthly Financial & Pipeline Report
        </h2>
        <p className="text-xs text-slate-500">
          Manually collected payments are tracked separately from quoted totals.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Month</th>
                <th className="px-4 py-2.5">Orders</th>
                <th className="px-4 py-2.5">Enquiries</th>
                <th className="px-4 py-2.5">Quoted Value</th>
                <th className="px-4 py-2.5">Manually Collected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {monthlyGrowth.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    No monthly data recorded yet.
                  </td>
                </tr>
              ) : (
                monthlyGrowth.map((m) => (
                  <tr key={m.monthKey}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{m.month}</td>
                    <td className="px-4 py-3">{m.orders}</td>
                    <td className="px-4 py-3">{m.enquiries}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{formatINR(m.quoted)}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">{formatINR(m.collected)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </div>
  );
}
