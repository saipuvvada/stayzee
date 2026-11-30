const DEFAULT_ALERT_EMAIL = "saipuvvada12@gmail.com";

function getAlertEmail(): string {
  return (
    process.env.ADMIN_ALERT_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    DEFAULT_ALERT_EMAIL
  );
}

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

async function sendViaResend({ to, subject, html, replyTo }: SendEmailParams): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.info(
      `[Email] RESEND_API_KEY not set — skipped email "${subject}" to ${to}.`
    );
    return;
  }

  const from =
    process.env.EMAIL_FROM?.trim() || "StaYZee <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`[Email] Resend API error (${res.status}): ${text}`);
  }
}

export async function sendOrderAlertEmail(params: {
  orderNumber: string;
  pgName: string;
  ownerName: string;
  contactNumber: string;
  email: string;
  city: string;
  totalAmount: number;
}): Promise<void> {
  const adminEmail = getAlertEmail();
  await sendViaResend({
    to: adminEmail,
    replyTo: params.email,
    subject: `New StaYZee Order ${params.orderNumber} — ${params.pgName}`,
    html: `
      <h2>New Website Order Request</h2>
      <p><strong>Order ID:</strong> ${params.orderNumber}</p>
      <p><strong>PG / Business Name:</strong> ${params.pgName}</p>
      <p><strong>Owner:</strong> ${params.ownerName}</p>
      <p><strong>Phone:</strong> ${params.contactNumber}</p>
      <p><strong>Email:</strong> ${params.email}</p>
      <p><strong>City:</strong> ${params.city}</p>
      <p><strong>Quoted Amount:</strong> ₹${params.totalAmount.toLocaleString("en-IN")}</p>
    `,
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
}): Promise<void> {
  const adminEmail = getAlertEmail();
  await sendViaResend({
    to: adminEmail,
    replyTo: params.email,
    subject: `New StaYZee Enquiry ${params.enquiryCode} — ${params.pgName || params.name}`,
    html: `
      <h2>New Website Enquiry</h2>
      <p><strong>Enquiry Code:</strong> ${params.enquiryCode}</p>
      <p><strong>Name:</strong> ${params.name}</p>
      <p><strong>Phone:</strong> ${params.phone}</p>
      <p><strong>Email:</strong> ${params.email}</p>
      <p><strong>PG Name:</strong> ${params.pgName || "—"}</p>
      <p><strong>City:</strong> ${params.city}</p>
      <p><strong>Message:</strong> ${params.message}</p>
    `,
  });
}
