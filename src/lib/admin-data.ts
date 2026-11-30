import { createServerSupabaseClient } from "@/lib/supabase/server";
import type {
  Customer,
  Enquiry,
  Order,
  OrderNote,
  OrderStatusHistory,
  Package,
  Payment,
  Template,
} from "@/types/database";

export interface AdminDataset {
  orders: Order[];
  enquiries: Enquiry[];
  customers: Customer[];
  payments: Payment[];
  templates: Template[];
  packages: Package[];
}

export async function fetchAdminDataset(): Promise<AdminDataset> {
  const supabase = await createServerSupabaseClient();

  const [ordersRes, enquiriesRes, customersRes, paymentsRes, templatesRes, packagesRes] =
    await Promise.all([
      supabase
        .from("orders")
        .select("*, customer:customers(*), template:templates(*), package:packages(*)")
        .order("created_at", { ascending: false }),
      supabase
        .from("enquiries")
        .select("*, customer:customers(*), template:templates(*), package:packages(*)")
        .order("created_at", { ascending: false }),
      supabase
        .from("customers")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("payments")
        .select("*, recorder:profiles(id, full_name)")
        .order("payment_date", { ascending: false })
        .order("created_at", { ascending: false }),
      supabase
        .from("templates")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase
        .from("packages")
        .select("*")
        .order("price", { ascending: true }),
    ]);

  return {
    orders: (ordersRes.data ?? []) as Order[],
    enquiries: (enquiriesRes.data ?? []) as Enquiry[],
    customers: (customersRes.data ?? []) as Customer[],
    payments: (paymentsRes.data ?? []) as Payment[],
    templates: (templatesRes.data ?? []) as Template[],
    packages: (packagesRes.data ?? []) as Package[],
  };
}

export async function fetchOrderDetail(orderId: string): Promise<{
  order: Order | null;
  payments: Payment[];
  notes: OrderNote[];
  history: OrderStatusHistory[];
}> {
  const supabase = await createServerSupabaseClient();

  const [orderRes, paymentsRes, notesRes, historyRes] = await Promise.all([
    supabase
      .from("orders")
      .select("*, customer:customers(*), template:templates(*), package:packages(*)")
      .eq("id", orderId)
      .maybeSingle(),
    supabase
      .from("payments")
      .select("*, recorder:profiles(id, full_name)")
      .eq("order_id", orderId)
      .order("payment_date", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("order_notes")
      .select("*, author:profiles(id, full_name)")
      .eq("order_id", orderId)
      .order("created_at", { ascending: false }),
    supabase
      .from("order_status_history")
      .select("*, changer:profiles(id, full_name)")
      .eq("order_id", orderId)
      .order("created_at", { ascending: false }),
  ]);

  return {
    order: (orderRes.data as Order) ?? null,
    payments: (paymentsRes.data ?? []) as Payment[],
    notes: (notesRes.data ?? []) as OrderNote[],
    history: (historyRes.data ?? []) as OrderStatusHistory[],
  };
}
