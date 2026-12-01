import { NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/server";
import { generateEnquiryCode } from "@/lib/format";

export async function POST(request: Request) {
  try {
    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        {
          error:
            process.env.NODE_ENV === "production"
              ? "We couldn't submit your request right now. Please try again in a moment, or contact us on WhatsApp."
              : "Database connection is not configured yet. Set Supabase credentials in .env.local.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const pgName = String(body.pg_name ?? "").trim();
    const city = String(body.city ?? "").trim();
    const message = String(body.message ?? "").trim();
    const source = String(body.source ?? "Website Enquiry Form").trim();

    if (!name || !phone || !email || !city || !message) {
      return NextResponse.json(
        { error: "Name, phone, email, city, and message are required." },
        { status: 400 }
      );
    }

    const supabase = createAdminSupabaseClient();

    const { data: existingCustomer } = await supabase
      .from("customers")
      .select("id")
      .ilike("email", email)
      .limit(1)
      .maybeSingle();

    let customerId: string;

    if (existingCustomer) {
      customerId = existingCustomer.id;
    } else {
      const { data: newCustomer, error: custErr } = await supabase
        .from("customers")
        .insert({
          name,
          email,
          phone,
          business_name: pgName,
          city,
          address: "",
          is_sample: false,
        })
        .select("id")
        .single();

      if (custErr || !newCustomer) {
        return NextResponse.json(
          { error: custErr?.message ?? "Failed to register enquiry contact." },
          { status: 500 }
        );
      }
      customerId = newCustomer.id;
    }

    const enquiryCode = generateEnquiryCode();

    const { data: enquiry, error: enqErr } = await supabase
      .from("enquiries")
      .insert({
        enquiry_code: enquiryCode,
        customer_id: customerId,
        template_id: body.template_id ? String(body.template_id) : null,
        package_id: body.package_id ? String(body.package_id) : null,
        pg_name: pgName,
        city,
        message,
        source,
        status: "new",
        is_sample: false,
      })
      .select("id, enquiry_code")
      .single();

    if (enqErr || !enquiry) {
      return NextResponse.json(
        { error: enqErr?.message ?? "Failed to save enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { id: enquiry.id, enquiry_code: enquiry.enquiry_code },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      { error: "Unexpected error submitting enquiry." },
      { status: 500 }
    );
  }
}
