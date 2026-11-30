import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { PaymentMethod, PaymentType } from "@/types/database";

const VALID_METHODS: PaymentMethod[] = ["upi", "bank_transfer", "cash", "other"];
const VALID_TYPES: PaymentType[] = ["advance", "final", "partial", "refund"];

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: orderId } = await params;
  const body = await request.json();

  const amount = Number(body.amount);
  const paymentMethod = String(body.payment_method ?? "upi") as PaymentMethod;
  const paymentType = String(body.payment_type ?? "advance") as PaymentType;
  const paymentDate = String(body.payment_date ?? new Date().toISOString().slice(0, 10));
  const transactionReference = String(body.transaction_reference ?? "").trim();
  const notes = String(body.notes ?? "").trim();

  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "Payment amount must be greater than zero." }, { status: 400 });
  }
  if (!VALID_METHODS.includes(paymentMethod)) {
    return NextResponse.json({ error: "Invalid payment method." }, { status: 400 });
  }
  if (!VALID_TYPES.includes(paymentType)) {
    return NextResponse.json({ error: "Invalid payment type." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();

  const { data: order } = await supabase
    .from("orders")
    .select("id, is_sample")
    .eq("id", orderId)
    .single();

  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  // Strictly manual payment recording; gateway verification is false
  const { data: payment, error: insertErr } = await supabase
    .from("payments")
    .insert({
      order_id: orderId,
      amount,
      payment_type: paymentType,
      payment_method: paymentMethod,
      payment_source: "manual",
      transaction_reference: transactionReference,
      payment_date: paymentDate,
      notes,
      recorded_by: admin.userId,
      is_verified_by_gateway: false,
      is_sample: order.is_sample,
    })
    .select("*, recorder:profiles(id, full_name)")
    .single();

  if (insertErr) {
    return NextResponse.json({ error: insertErr.message }, { status: 500 });
  }

  // Fetch updated order totals (computed by DB trigger)
  const { data: updatedOrder } = await supabase
    .from("orders")
    .select("total_amount, advance_amount, balance_amount")
    .eq("id", orderId)
    .single();

  return NextResponse.json(
    { payment, orderTotals: updatedOrder },
    { status: 201 }
  );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: orderId } = await params;
  const { searchParams } = new URL(request.url);
  const paymentId = searchParams.get("paymentId");

  if (!paymentId) {
    return NextResponse.json({ error: "paymentId is required" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("payments")
    .delete()
    .eq("id", paymentId)
    .eq("order_id", orderId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: updatedOrder } = await supabase
    .from("orders")
    .select("total_amount, advance_amount, balance_amount")
    .eq("id", orderId)
    .single();

  return NextResponse.json({ orderTotals: updatedOrder });
}
