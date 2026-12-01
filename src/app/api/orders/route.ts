import { NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/server";
import { generateOrderNumber } from "@/lib/format";
import { sendOrderAlertEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        {
          error:
            process.env.NODE_ENV === "production"
              ? "We couldn't submit your request right now. Please try again in a moment, or contact us on WhatsApp."
              : "Database connection is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in .env.local.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();

    const pgName = String(body.pg_name ?? "").trim();
    const ownerName = String(body.owner_name ?? "").trim();
    const contactNumber = String(body.contact_number ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const city = String(body.city ?? "").trim();
    const fullAddress = String(body.full_address ?? "").trim();

    if (!pgName || !ownerName || !contactNumber || !email || !city || !fullAddress) {
      return NextResponse.json(
        { error: "All required business information fields must be completed." },
        { status: 400 }
      );
    }

    if (!email.includes("@")) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const supabase = createAdminSupabaseClient();

    // Look up selected package price securely on server
    let packagePrice = 0;
    let packageName: string | null = null;
    let packageId: string | null = body.package_id ? String(body.package_id) : null;
    if (packageId) {
      const { data: pkg } = await supabase
        .from("packages")
        .select("id, price, name")
        .eq("id", packageId)
        .single();
      if (pkg) {
        packagePrice = Number(pkg.price ?? 0);
        packageName = pkg.name ?? null;
      } else {
        packageId = null;
      }
    }

    let templateName: string | null = null;
    let templateId: string | null = body.template_id ? String(body.template_id) : null;
    if (templateId) {
      const { data: tpl } = await supabase
        .from("templates")
        .select("id, name")
        .eq("id", templateId)
        .single();
      if (tpl) {
        templateName = tpl.name ?? null;
      } else {
        templateId = null;
      }
    }

    // Upsert or reuse customer record by email
    const { data: existingCustomer } = await supabase
      .from("customers")
      .select("id")
      .ilike("email", email)
      .limit(1)
      .maybeSingle();

    let customerId: string;

    if (existingCustomer) {
      customerId = existingCustomer.id;
      await supabase
        .from("customers")
        .update({
          name: ownerName,
          phone: contactNumber,
          business_name: pgName,
          city,
          address: fullAddress,
          is_sample: false,
        })
        .eq("id", customerId);
    } else {
      const { data: newCustomer, error: customerErr } = await supabase
        .from("customers")
        .insert({
          name: ownerName,
          email,
          phone: contactNumber,
          business_name: pgName,
          city,
          address: fullAddress,
          is_sample: false,
        })
        .select("id")
        .single();

      if (customerErr || !newCustomer) {
        return NextResponse.json(
          { error: customerErr?.message ?? "Failed to create customer record." },
          { status: 500 }
        );
      }
      customerId = newCustomer.id;
    }

    const orderNumber = generateOrderNumber();

    const businessDetails = {
      owner_name: ownerName,
      contact_number: contactNumber,
      email,
      city,
      full_address: fullAddress,
      property_count: Math.max(1, Number(body.property_count) || 1),
      accommodation_type: String(body.accommodation_type ?? "Co-ed"),
      preferred_domain: String(body.preferred_domain ?? "").trim(),
    };

    const facilities = {
      room_count: Math.max(1, Number(body.room_count) || 1),
      room_types: Array.isArray(body.room_types) ? body.room_types : [],
      pricing: String(body.pricing ?? "").trim(),
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      food_facilities: String(body.food_facilities ?? "").trim(),
      wifi: String(body.wifi ?? "").trim(),
      laundry: String(body.laundry ?? "").trim(),
      security: String(body.security ?? "").trim(),
      parking: String(body.parking ?? "").trim(),
      housekeeping: String(body.housekeeping ?? "").trim(),
      property_description: String(body.property_description ?? "").trim(),
      uploaded_images: Array.isArray(body.uploaded_images) ? body.uploaded_images : [],
    };

    const requirements = {
      required_pages: Array.isArray(body.required_pages) ? body.required_pages : [],
      required_features: Array.isArray(body.required_features) ? body.required_features : [],
      custom_requirements: String(body.custom_requirements ?? "").trim(),
      acquisition_source: String(body.acquisition_source ?? "Direct Website").trim(),
    };

    const { data: order, error: orderErr } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        customer_id: customerId,
        template_id: templateId,
        package_id: packageId,
        pg_name: pgName,
        business_details: businessDetails,
        facilities,
        requirements,
        total_amount: packagePrice,
        advance_amount: 0,
        balance_amount: packagePrice,
        status: "new_enquiry",
        is_sample: false,
      })
      .select("id, order_number, total_amount")
      .single();

    if (orderErr || !order) {
      return NextResponse.json(
        { error: orderErr?.message ?? "Failed to create order." },
        { status: 500 }
      );
    }

    await supabase.from("order_status_history").insert({
      order_id: order.id,
      previous_status: null,
      new_status: "new_enquiry",
    });

    // Best-effort admin alert. Never block or fail a saved order.
    let notified = false;
    let notifyStatus = "";
    let notifyMessage = "";
    try {
      const alert = await sendOrderAlertEmail({
        orderNumber: order.order_number,
        pgName,
        ownerName,
        contactNumber,
        email,
        city,
        fullAddress,
        totalAmount: Number(order.total_amount ?? packagePrice),
        packageName,
        templateName,
      });
      notified = alert.ok;
      notifyStatus = alert.status === null ? "none" : String(alert.status);
      notifyMessage = alert.message;
    } catch (emailError) {
      console.error("Order alert email failed:", emailError);
    }

    return NextResponse.json(
      {
        id: order.id,
        order_number: order.order_number,
        total_amount: order.total_amount,
      },
      {
        status: 201,
        headers: {
          "x-admin-notified": notified ? "1" : "0",
          "x-admin-notify-status": notifyStatus,
          "x-admin-notify-message": notifyMessage.replace(/[^\x20-\x7e]/g, " ").slice(0, 140),
        },
      }
    );
  } catch (err) {
    console.error("Order submission error:", err);
    return NextResponse.json(
      { error: "Unexpected error submitting website request." },
      { status: 500 }
    );
  }
}
