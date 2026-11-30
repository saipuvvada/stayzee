import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { generateOrderNumber } from "@/lib/format";
import type { EnquiryStatus } from "@/types/database";

const VALID_ENQUIRY_STATUSES: EnquiryStatus[] = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "lost",
];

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

  const updates: Record<string, unknown> = {};
  if (body.status !== undefined) {
    const st = String(body.status) as EnquiryStatus;
    if (!VALID_ENQUIRY_STATUSES.includes(st)) {
      return NextResponse.json({ error: "Invalid enquiry status" }, { status: 400 });
    }
    updates.status = st;
  }
  if (body.follow_up_date !== undefined) {
    updates.follow_up_date = body.follow_up_date ? String(body.follow_up_date) : null;
  }
  if (body.notes !== undefined) {
    updates.notes = String(body.notes);
  }

  const { data, error } = await supabase
    .from("enquiries")
    .update(updates)
    .eq("id", id)
    .select("*, customer:customers(*), template:templates(*), package:packages(*)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiry: data });
}

// Convert enquiry into an Order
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
  const supabase = await createServerSupabaseClient();

  const { data: enquiry, error: enqErr } = await supabase
    .from("enquiries")
    .select("*, customer:customers(*)")
    .eq("id", id)
    .single();

  if (enqErr || !enquiry) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  if (enquiry.converted_order_id) {
    return NextResponse.json(
      { error: "This enquiry has already been converted to an order." },
      { status: 400 }
    );
  }

  const templateId = body.template_id || enquiry.template_id || null;
  const packageId = body.package_id || enquiry.package_id || null;
  const pgName = String(body.pg_name || enquiry.pg_name || enquiry.customer?.business_name || "PG Property").trim();
  const quotedAmount = Math.max(0, Number(body.total_amount ?? 0));

  const orderNumber = generateOrderNumber();

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      customer_id: enquiry.customer_id,
      template_id: templateId,
      package_id: packageId,
      pg_name: pgName,
      business_details: {
        owner_name: enquiry.customer?.name ?? "",
        contact_number: enquiry.customer?.phone ?? "",
        email: enquiry.customer?.email ?? "",
        city: enquiry.city || enquiry.customer?.city || "",
        full_address: enquiry.customer?.address ?? "",
        property_count: 1,
        accommodation_type: String(body.accommodation_type ?? "Co-ed"),
      },
      facilities: {
        room_count: 20,
        room_types: [],
        pricing: "",
        amenities: [],
        food_facilities: "",
        wifi: "",
        laundry: "",
        security: "",
        parking: "",
        housekeeping: "",
        property_description: enquiry.message ?? "",
      },
      requirements: {
        required_pages: ["Home Page", "Rooms & Tariff", "Contact & Visit Booking"],
        required_features: ["Direct WhatsApp Booking"],
        custom_requirements: enquiry.notes ?? "",
        acquisition_source: enquiry.source || "Enquiry Conversion",
      },
      total_amount: quotedAmount,
      advance_amount: 0,
      balance_amount: quotedAmount,
      status: "order_confirmed",
      is_sample: enquiry.is_sample,
    })
    .select("*")
    .single();

  if (orderErr || !order) {
    return NextResponse.json(
      { error: orderErr?.message ?? "Failed to create order from enquiry" },
      { status: 500 }
    );
  }

  await Promise.all([
    supabase.from("order_status_history").insert({
      order_id: order.id,
      previous_status: null,
      new_status: "order_confirmed",
      changed_by: admin.userId,
    }),
    supabase
      .from("enquiries")
      .update({
        status: "converted",
        converted_order_id: order.id,
      })
      .eq("id", id),
  ]);

  return NextResponse.json({ order }, { status: 201 });
}
