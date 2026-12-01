import { NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/server";
import { generateEnquiryCode } from "@/lib/format";
import { sendEnquiryAlertEmail } from "@/lib/email";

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

    const templateId = body.template_id ? String(body.template_id) : null;
    const packageId = body.package_id ? String(body.package_id) : null;

    let templateName: string | null = null;
    if (templateId) {
      const { data: tpl } = await supabase
        .from("templates")
        .select("name")
        .eq("id", templateId)
        .single();
      templateName = tpl?.name ?? null;
    }

    let packageName: string | null = null;
    if (packageId) {
      const { data: pkg } = await supabase
        .from("packages")
        .select("name")
        .eq("id", packageId)
        .single();
      packageName = pkg?.name ?? null;
    }

    const { data: enquiry, error: enqErr } = await supabase
      .from("enquiries")
      .insert({
        enquiry_code: enquiryCode,
        customer_id: customerId,
        template_id: templateId,
        package_id: packageId,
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

    // Best-effort admin alert. Never block or fail a saved enquiry.
    let notified = false;
    let notifyStatus = "";
    let notifyMessage = "";
    try {
      const alert = await sendEnquiryAlertEmail({
        enquiryCode: enquiry.enquiry_code,
        name,
        phone,
        email,
        pgName,
        city,
        message,
        source,
        templateName,
        packageName,
      });
      notified = alert.ok;
      notifyStatus = alert.status === null ? "none" : String(alert.status);
      notifyMessage = alert.message;
    } catch (emailError) {
      console.error("Enquiry alert email failed:", emailError);
    }

    return NextResponse.json(
      { id: enquiry.id, enquiry_code: enquiry.enquiry_code },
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
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      { error: "Unexpected error submitting enquiry." },
      { status: 500 }
    );
  }
}
