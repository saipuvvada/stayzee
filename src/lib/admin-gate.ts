/**
 * One-time unlock token for the private admin panel.
 *
 * The token is signed with HMAC-SHA256 and short-lived. It is consumed by the
 * middleware on the first full page load after a successful password unlock,
 * which means reopening the panel or reloading always asks for the password
 * again. Both Edge (middleware) and Node (server action) runtimes are supported.
 */

const GATE_COOKIE = "admin_gate";
const GATE_TTL_MS = 2 * 60 * 1000;

export { GATE_COOKIE };

function getSecret(): string {
  return (
    process.env.ADMIN_GATE_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  );
}

function bytesToHex(bytes: Uint8Array): string {
  let out = "";
  for (const byte of bytes) out += byte.toString(16).padStart(2, "0");
  return out;
}

function hexToBytes(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function sign(payload: string): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  return bytesToHex(new Uint8Array(signature));
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function createGateToken(): Promise<string | null> {
  const issuedAt = Date.now();
  const nonce = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
  const payload = `${issuedAt}.${nonce}`;
  const signature = await sign(payload);
  return signature ? `${payload}.${signature}` : null;
}

export async function verifyGateToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [issuedAtRaw, nonce, signatureHex] = parts;
  if (!nonce || !signatureHex) return false;

  const issuedAt = Number(issuedAtRaw);
  const age = Date.now() - issuedAt;
  if (!Number.isFinite(issuedAt) || age < 0 || age > GATE_TTL_MS) return false;

  const providedSignature = hexToBytes(signatureHex);
  if (!providedSignature) return false;

  const expectedSignature = await sign(`${issuedAtRaw}.${nonce}`);
  if (!expectedSignature) return false;

  return constantTimeEqual(
    providedSignature,
    hexToBytes(expectedSignature) ?? new Uint8Array()
  );
}

/**
 * True for a browser document navigation. Client-side route changes, link
 * prefetches, RSC requests and Server Action posts are excluded so that the
 * one-time token is only consumed when the panel is actually opened.
 */
export function isFullPageLoad(
  headers: { get(name: string): string | null }
): boolean {
  if (headers.get("rsc") === "1") return false;
  if (headers.get("next-action")) return false;

  const destination = headers.get("sec-fetch-dest");
  if (destination) return destination === "document";

  // Missing Fetch Metadata headers (curl, some proxies, older browsers) must
  // still be challenged, so only explicit non-document accepts are excluded.
  const accept = headers.get("accept") ?? "";
  if (accept.includes("text/x-component")) return false;
  if (accept && !accept.includes("text/html") && !accept.includes("*/*")) {
    return false;
  }

  return true;
}
