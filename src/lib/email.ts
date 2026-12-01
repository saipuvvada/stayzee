/**
 * Admin notifications for new website requests and enquiries.
 *
 * Delivered through FormSubmit (https://formsubmit.co) — no SMTP credentials
 * needed. The first email sent from a new page address triggers a one-time
 * activation link from FormSubmit; after that link is clicked, every
 * submission from that address is forwarded to the admin inbox.
 *
 * The form address is deliberately fixed (production home page) so the form
 * never re-activates just because a request came from localhost or a preview
 * deployment. Override with FORMSUBMIT_FORM_URL if the domain changes.
 *
 * Sending is best-effort: a delivery failure is logged but never fails the
 * customer's submission.
 */

const DEFAULT_ALERT_EMAIL = "saipuvvada12@gmail.com";
const DEFAULT_FORM_URL = "https://stayzee.vercel.app/";

function getNotificationEmail(): string {
  return (
    process.env.FORMSUBMIT_EMAIL?.trim() ||
    process.env.ADMIN_ALERT_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    DEFAULT_ALERT_EMAIL
  );
}

function getFormUrl(): string {
  const raw = process.env.FORMSUBMIT_FORM_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) return raw;
  return DEFAULT_FORM_URL;
}

type FormSubmitValue = string | number | boolean | undefined | null;

export type AlertResult = {
  ok: boolean;
  status: number | null;
  message: string;
};

interface SendAlertParams {
  subject: string;
  replyTo?: string;
  fields: Record<string, FormSubmitValue>;
}

async function sendViaFormSubmit({
  subject,
  replyTo,
  fields,
}: SendAlertParams): Promise<AlertResult> {
  const email = getNotificationEmail();
  const formUrl = getFormUrl();

  const payload: Record<string, string | number | boolean> = {
    _subject: subject,
    _template: "table",
    _captcha: "false",
    // FormSubmit requires a form URL for server-side posts (no browser Referer).
    _url: formUrl,
  };

  if (replyTo) payload._replyto = replyTo;

  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null || value === "") continue;
    payload[key] = value;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(email)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: new URL(formUrl).origin,
          Referer: formUrl,
          "User-Agent": "StaYZee-Notifier/1.0",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );

    const text = await res.text().catch(() => "");

    if (!res.ok) {
      console.error(
        `[Email] FormSubmit rejected "${subject}" (${res.status}): ${text.slice(0, 300)}`
      );
      return { ok: false, status: res.status, message: text.slice(0, 180) };
    }

    // FormSubmit answers HTTP 200 for both success and failure.
    const parsed = safeJson(text);
    const success = parsed ? String(parsed.success) === "true" : false;
    const message = parsed?.message ? String(parsed.message) : text;

    if (!success) {
      console.warn(
        `[Email] FormSubmit refused "${subject}" for ${email}: ${message.slice(0, 200)}`
      );
      return { ok: false, status: res.status, message: message.slice(0, 180) };
    }

    console.info(
      `[Email] FormSubmit accepted "${subject}" for ${email}: ${text.slice(0, 200)}`
    );
    return { ok: true, status: res.status, message: "ok" };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[Email] FormSubmit request failed for "${subject}": ${message}`);
    return { ok: false, status: null, message: message.slice(0, 180) };
  } finally {
    clearTimeout(timeout);
  }
}

function safeJson(text: string): { success?: unknown; message?: unknown } | null {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function formatReceivedAt(): string {
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export async function sendOrderAlertEmail(params: {
  orderNumber: string;
  pgName: string;
  ownerName: string;
  contactNumber: string;
  email: string;
  city: string;
  fullAddress?: string;
  totalAmount: number;
  packageName?: string | null;
  templateName?: string | null;
}): Promise<AlertResult> {
  return sendViaFormSubmit({
    subject: `New StaYZee Order ${params.orderNumber} — ${params.pgName}`,
    replyTo: params.email,
    fields: {
      "Request Type": "Website Order Request",
      "Order ID": params.orderNumber,
      "PG / Business Name": params.pgName,
      "Owner Name": params.ownerName,
      "Phone": params.contactNumber,
      "Email": params.email,
      "City": params.city,
      "Full Address": params.fullAddress || "—",
      "Package": params.packageName || "Not selected",
      "Template": params.templateName || "Not selected",
      "Quoted Amount": `₹${params.totalAmount.toLocaleString("en-IN")}`,
      "Received": formatReceivedAt(),
    },
  });
}

export async function sendEnquiryAlertEmail(params: {
  enquiryCode: string;
  name: string;
  phone: string;
  email: string;
  pgName: string;
  city: string;
  message: string;
  source?: string;
  templateName?: string | null;
  packageName?: string | null;
}): Promise<AlertResult> {
  return sendViaFormSubmit({
    subject: `New StaYZee Enquiry ${params.enquiryCode} — ${params.pgName || params.name}`,
    replyTo: params.email,
    fields: {
      "Request Type": "Website Enquiry",
      "Enquiry Code": params.enquiryCode,
      "Name": params.name,
      "Phone": params.phone,
      "Email": params.email,
      "PG Name": params.pgName || "—",
      "City": params.city,
      "Message": params.message,
      "Source": params.source || "Website Enquiry Form",
      "Template": params.templateName || "Not selected",
      "Package": params.packageName || "Not selected",
      "Received": formatReceivedAt(),
    },
  });
}
