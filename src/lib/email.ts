/**
 * Admin notifications for new website requests and enquiries.
 *
 * Delivered through FormSubmit (https://formsubmit.co) — no SMTP credentials
 * needed. The first email sent to a new address triggers a one-time activation
 * link from FormSubmit; after that link is clicked, every submission is
 * forwarded to the admin inbox.
 *
 * Sending is best-effort: a delivery failure is logged but never fails the
 * customer's submission.
 */

const DEFAULT_ALERT_EMAIL = "saipuvvada12@gmail.com";

function getNotificationEmail(): string {
  return (
    process.env.FORMSUBMIT_EMAIL?.trim() ||
    process.env.ADMIN_ALERT_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    DEFAULT_ALERT_EMAIL
  );
}

const FALLBACK_ORIGIN = "https://stayzee.vercel.app";

/**
 * Resolve the public origin from the incoming request so alerts always link to
 * the domain the customer actually used. Falls back to NEXT_PUBLIC_APP_URL and
 * finally the production domain — never to a localhost value in production.
 */
export function getRequestOrigin(request: Request): string {
  try {
    const url = new URL(request.url);
    const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || request.headers.get("host") || url.host;
    const proto = forwardedProto || url.protocol.replace(":", "");
    if (host && !/^localhost(:\d+)?$/i.test(host) && !/^127\.0\.0\.1(:\d+)?$/i.test(host)) {
      return `${proto}://${host}`;
    }
  } catch {
    // ignore and fall through
  }

  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw) && !/localhost|127\.0\.0\.1/i.test(raw)) {
    return raw.replace(/\/+$/, "");
  }

  return FALLBACK_ORIGIN;
}

type FormSubmitValue = string | number | boolean | undefined | null;

interface SendAlertParams {
  subject: string;
  replyTo?: string;
  fields: Record<string, FormSubmitValue>;
  origin?: string;
}

async function sendViaFormSubmit({
  subject,
  replyTo,
  fields,
  origin,
}: SendAlertParams): Promise<boolean> {
  const email = getNotificationEmail();
  const resolvedOrigin = origin || FALLBACK_ORIGIN;

  const payload: Record<string, string | number | boolean> = {
    _subject: subject,
    _template: "table",
    _captcha: "false",
    _url: `${resolvedOrigin}/admin`,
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
          Origin: resolvedOrigin,
          Referer: `${resolvedOrigin}/`,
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
      return false;
    }

    const needsActivation = /needs activation/i.test(text);

    if (needsActivation) {
      console.warn(
        `[Email] FormSubmit needs activation for ${email}. Open the inbox and click the activation link.`
      );
      return false;
    }

    console.info(
      `[Email] FormSubmit accepted "${subject}" for ${email}: ${text.slice(0, 200)}`
    );
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[Email] FormSubmit request failed for "${subject}": ${message}`);
    return false;
  } finally {
    clearTimeout(timeout);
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
  origin?: string;
}): Promise<boolean> {
  return sendViaFormSubmit({
    subject: `New StaYZee Order ${params.orderNumber} — ${params.pgName}`,
    replyTo: params.email,
    origin: params.origin,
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
  origin?: string;
}): Promise<boolean> {
  return sendViaFormSubmit({
    subject: `New StaYZee Enquiry ${params.enquiryCode} — ${params.pgName || params.name}`,
    replyTo: params.email,
    origin: params.origin,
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
