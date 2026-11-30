"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpDown, Download, ExternalLink, Filter, Search } from "lucide-react";
import type { Order, Template } from "@/types/database";
import { ORDER_STATUS_LIST, ORDER_STATUS_META } from "@/lib/constants";
import { downloadCsv, formatDate, formatINR } from "@/lib/format";
import { OrderStatusBadge } from "@/components/admin/StatusBadge";

interface OrdersTableClientProps {
  orders: Order[];
  templates: Template[];
  initialQuery?: string;
}

type SortKey = "created_at" | "order_number" | "total_amount" | "balance_amount" | "status";

export function OrdersTableClient({
  orders,
  templates,
  initialQuery = "",
}: OrdersTableClientProps) {
  const router = useRouter();
  const [search, setSearch] = useState(initialQuery);
  const [statusFilter, setStatusFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [templateFilter, setTemplateFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [hideSample, setHideSample] = useState(false);

  const cities = useMemo(() => {
    const set = new Set<string>();
    orders.forEach((o) => {
      const c = o.business_details?.city || o.customer?.city;
      if (c) set.add(c);
    });
    return Array.from(set).sort();
  }, [orders]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders
      .filter((o) => {
        if (hideSample && o.is_sample) return false;
        if (statusFilter !== "all" && o.status !== statusFilter) return false;
        const city = o.business_details?.city || o.customer?.city || "";
        if (cityFilter !== "all" && city !== cityFilter) return false;
        if (templateFilter !== "all" && o.template_id !== templateFilter) return false;
        if (dateFrom && new Date(o.created_at) < new Date(`${dateFrom}T00:00:00`)) return false;
        if (dateTo && new Date(o.created_at) > new Date(`${dateTo}T23:59:59`)) return false;
        if (q) {
          const hay = [
            o.order_number,
            o.pg_name,
            o.customer?.name,
            o.customer?.phone,
            o.customer?.email,
            city,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortKey === "created_at") {
          cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        } else if (sortKey === "total_amount") {
          cmp = Number(a.total_amount) - Number(b.total_amount);
        } else if (sortKey === "balance_amount") {
          cmp = Number(a.balance_amount) - Number(b.balance_amount);
        } else if (sortKey === "order_number") {
          cmp = a.order_number.localeCompare(b.order_number);
        } else if (sortKey === "status") {
          cmp = a.status.localeCompare(b.status);
        }
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [
    orders,
    search,
    statusFilter,
    cityFilter,
    templateFilter,
    dateFrom,
    dateTo,
    sortKey,
    sortDir,
    hideSample,
  ]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function handleExportCsv() {
    downloadCsv(
      `stayzee-orders-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        "Order ID",
        "Customer Name",
        "PG Name",
        "Contact Number",
        "City",
        "Selected Template",
        "Selected Package",
        "Quoted Amount",
        "Advance Received",
        "Remaining Amount",
        "Order Date",
        "Status",
        "Record Type",
      ],
      filtered.map((o) => [
        o.order_number,
        o.customer?.name ?? "",
        o.pg_name,
        o.business_details?.contact_number || o.customer?.phone || "",
        o.business_details?.city || o.customer?.city || "",
        o.template?.name ?? "",
        o.package?.name ?? "",
        o.total_amount,
        o.advance_amount,
        o.balance_amount,
        formatDate(o.created_at),
        ORDER_STATUS_META[o.status]?.label ?? o.status,
        o.is_sample ? "Sample" : "Real",
      ])
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Order Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track website requests, delivery milestones, and manually recorded balances.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={hideSample}
              onChange={(e) => setHideSample(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600"
            />
            Hide Sample Data
          </label>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-navy-800"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-6">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, Order ID, or PG name..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
          >
            <option value="all">All Statuses</option>
            {ORDER_STATUS_LIST.map((st) => (
              <option key={st} value={st}>
                {ORDER_STATUS_META[st].label}
              </option>
            ))}
          </select>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
          >
            <option value="all">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={templateFilter}
            onChange={(e) => setTemplateFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
          >
            <option value="all">All Templates</option>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("all");
              setCityFilter("all");
              setTemplateFilter("all");
              setDateFrom("");
              setDateTo("");
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Filter className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 text-xs">
          <span className="font-semibold text-slate-500">Order Date Range:</span>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No orders match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort("order_number")}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      Order ID
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">PG Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3">Template</th>
                  <th className="px-4 py-3">Package</th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort("total_amount")}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      Quoted
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">Advance</th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort("balance_amount")}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      Remaining
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort("created_at")}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      Order Date
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleSort("status")}
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      Status
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((order) => {
                  const city =
                    order.business_details?.city || order.customer?.city || "—";
                  const phone =
                    order.business_details?.contact_number ||
                    order.customer?.phone ||
                    "—";

                  return (
                    <tr
                      key={order.id}
                      onClick={() => router.push(`/admin/orders/${order.id}`)}
                      className="cursor-pointer transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-indigo-600">
                        {order.order_number}
                        {order.is_sample && (
                          <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-amber-800">
                            SAMPLE
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-900">
                        {order.customer?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {order.pg_name}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                        {phone}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{city}</td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {order.template?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {order.package?.name ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-900">
                        {formatINR(order.total_amount)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-medium text-emerald-700">
                        {formatINR(order.advance_amount)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-amber-700">
                        {formatINR(order.balance_amount)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">
                        {formatDate(order.created_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                        >
                          Manage
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
