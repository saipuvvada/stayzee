import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ORDER_STATUS_LIST } from "@/lib/constants";
import type { OrderStatus } from "@/types/database";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const supabase = await createServerSupabaseClient();

  const { data: existing, error: fetchErr } = await supabase
    .from("orders")
    .select("id, status, total_amount")
    .eq("id", id)
    .single();

  if (fetchErr || !existing) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const updates: Record<string, unknown> = {};

  if (body.status !== undefined) {
    const nextStatus = String(body.status) as OrderStatus;
    if (!ORDER_STATUS_LIST.includes(nextStatus)) {
      return NextResponse.json({ error: "Invalid order status" }, { status: 400 });
    }
    updates.status = nextStatus;
  }

  if (body.preview_url !== undefined) {
    updates.preview_url = body.preview_url ? String(body.preview_url).trim() : null;
  }

  if (body.estimated_delivery_date !== undefined) {
    updates.estimated_delivery_date = body.estimated_delivery_date
      ? String(body.estimated_delivery_date)
      : null;
  }

  if (body.total_amount !== undefined) {
    const quoted = Number(body.total_amount);
    if (!Number.isFinite(quoted) || quoted < 0) {
      return NextResponse.json({ error: "Invalid quoted amount" }, { status: 400 });
    }
    updates.total_amount = quoted;
  }

  const { data: updated, error: updateErr } = await supabase
    .from("orders")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (updateErr) {
    return NextResponse.json({ error: updateErr.message }, { status: 500 });
  }

  if (updates.status && updates.status !== existing.status) {
    await supabase.from("order_status_history").insert({
      order_id: id,
      previous_status: existing.status,
      new_status: updates.status,
      changed_by: admin.userId,
    });
  }

  return NextResponse.json({ order: updated });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const noteText = String(body.note ?? "").trim();
  const isCustomerVisible = Boolean(body.is_customer_visible);

  if (!noteText) {
    return NextResponse.json({ error: "Note text is required" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { data: note, error } = await supabase
    .from("order_notes")
    .insert({
      order_id: id,
      note: noteText,
      is_customer_visible: isCustomerVisible,
      created_by: admin.userId,
    })
    .select("*, author:profiles(id, full_name)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ note }, { status: 201 });
}
