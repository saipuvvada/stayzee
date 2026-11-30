"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Mail, MapPin, Phone, Search, User, X } from "lucide-react";
import type { Customer, Enquiry, Order, Payment } from "@/types/database";
import { formatDate, formatINR } from "@/lib/format";
import { EnquiryStatusBadge, OrderStatusBadge } from "@/components/admin/StatusBadge";

interface CustomersClientProps {
  customers: Customer[];
  orders: Order[];
  enquiries: Enquiry[];
  payments: Payment[];
}

export function CustomersClient({
  customers,
  orders,
  enquiries,
  payments,
}: CustomersClientProps) {
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [hideSample, setHideSample] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  const enrichedCustomers = useMemo(() => {
    return customers.map((c) => {
      const custOrders = orders.filter((o) => o.customer_id === c.id);
      const custOrderIds = new Set(custOrders.map((o) => o.id));
      const custEnquiries = enquiries.filter((e) => e.customer_id === c.id);
      const custPayments = payments.filter((p) => custOrderIds.has(p.order_id));

      const totalQuoted = custOrders
        .filter((o) => o.status !== "cancelled")
        .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

      const totalRecordedPaid = custPayments.reduce(
        (sum, p) =>
          p.payment_type === "refund" ? sum - Number(p.amount) : sum + Number(p.amount),
        0
      );

      const dates = [
        ...custEnquiries.map((e) => e.created_at),
        ...custOrders.map((o) => o.created_at),
      ].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

      return {
        ...c,
        orders: custOrders,
        enquiries: custEnquiries,
        payments: custPayments,
        orderCount: custOrders.length,
        totalQuoted,
        totalRecordedPaid,
        latestActivity: dates[0] ?? c.created_at,
      };
    });
  }, [customers, orders, enquiries, payments]);

  const cities = useMemo(() => {
    const set = new Set<string>();
    enrichedCustomers.forEach((c) => {
      if (c.city) set.add(c.city);
    });
    return Array.from(set).sort();
  }, [enrichedCustomers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedCustomers.filter((c) => {
      if (hideSample && c.is_sample) return false;
      if (cityFilter !== "all" && c.city !== cityFilter) return false;
      if (q) {
        const hay = [c.name, c.email, c.phone, c.business_name, c.city]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedCustomers, search, cityFilter, hideSample]);

  const selectedCustomer = useMemo(
    () => enrichedCustomers.find((c) => c.id === selectedCustomerId) ?? null,
    [enrichedCustomers, selectedCustomerId]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Customer Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            PG business owners, order totals, manually recorded payments, and enquiry history.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={hideSample}
            onChange={(e) => setHideSample(e.target.checked)}
            className="rounded border-slate-300 text-indigo-600"
          />
          Hide Sample Customers
        </label>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone, email, or PG business..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
          />
        </div>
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
      </div>

      {/* Customers Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            No customers found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Customer Name</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Business Name</th>
                  <th className="px-5 py-3">Orders</th>
                  <th className="px-5 py-3">Total Quoted</th>
                  <th className="px-5 py-3">Recorded Payments</th>
                  <th className="px-5 py-3">Latest Enquiry / Activity</th>
                  <th className="px-5 py-3 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCustomerId(c.id)}
                    className="cursor-pointer transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      {c.name}
                      {c.is_sample && (
                        <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                          SAMPLE
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{c.phone}</td>
                    <td className="px-5 py-3.5 text-slate-600">{c.email}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">
                      {c.business_name || "—"}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-indigo-600">
                      {c.orderCount}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-slate-900">
                      {formatINR(c.totalQuoted)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-emerald-700">
                      {formatINR(c.totalRecordedPaid)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-slate-500">
                      {formatDate(c.latestActivity)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCustomerId(c.id);
                        }}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Profile Drawer */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
          <div className="h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {selectedCustomer.name}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {selectedCustomer.business_name || "PG Operator"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomerId(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                {selectedCustomer.phone}
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {selectedCustomer.email}
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Building2 className="h-3.5 w-3.5 text-slate-400" />
                {selectedCustomer.business_name || "—"}
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {selectedCustomer.address || selectedCustomer.city || "—"}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-[10px] font-semibold uppercase text-slate-500">Orders</p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {selectedCustomer.orderCount}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-[10px] font-semibold uppercase text-slate-500">Quoted</p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {formatINR(selectedCustomer.totalQuoted)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-[10px] font-semibold uppercase text-slate-500">
                  Paid (Manual)
                </p>
                <p className="mt-1 text-lg font-bold text-emerald-700">
                  {formatINR(selectedCustomer.totalRecordedPaid)}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Orders ({selectedCustomer.orders.length})
              </h3>
              <div className="mt-3 space-y-2.5">
                {selectedCustomer.orders.length === 0 ? (
                  <p className="text-xs text-slate-400">No orders yet.</p>
                ) : (
                  selectedCustomer.orders.map((o) => (
                    <Link
                      key={o.id}
                      href={`/admin/orders/${o.id}`}
                      className="block rounded-xl border border-slate-200 p-3.5 hover:border-indigo-300 hover:bg-indigo-50/20"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-indigo-600">
                          {o.order_number}
                        </span>
                        <OrderStatusBadge status={o.status} />
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-900">
                        {o.pg_name}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                        <span>Quoted: {formatINR(o.total_amount)}</span>
                        <span>Balance: {formatINR(o.balance_amount)}</span>
                        <span>{formatDate(o.created_at)}</span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Enquiries ({selectedCustomer.enquiries.length})
              </h3>
              <div className="mt-3 space-y-2.5">
                {selectedCustomer.enquiries.length === 0 ? (
                  <p className="text-xs text-slate-400">No separate enquiries.</p>
                ) : (
                  selectedCustomer.enquiries.map((e) => (
                    <div
                      key={e.id}
                      className="rounded-xl border border-slate-200 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-slate-800">
                          {e.enquiry_code}
                        </span>
                        <EnquiryStatusBadge status={e.status} />
                      </div>
                      <p className="mt-1.5 text-slate-600">{e.message}</p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {formatDate(e.created_at)}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
