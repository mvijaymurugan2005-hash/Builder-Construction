export const LOCAL_ADMIN_COOKIE = "local_admin_session";

function isSupabaseEnvSet(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      url.startsWith("https://") &&
      !url.includes("your-project-ref") &&
      !key.includes("your-supabase-anon-key")
  );
}

/**
 * Local preview admin mode is ONLY enabled when Supabase is not configured
 * AND LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_PASSWORD, and LOCAL_ADMIN_SECRET are set in .env.local.
 */
export function isLocalAdminEnabled(): boolean {
  if (isSupabaseEnvSet()) return false;
  return Boolean(
    process.env.LOCAL_ADMIN_EMAIL &&
      process.env.LOCAL_ADMIN_PASSWORD &&
      process.env.LOCAL_ADMIN_SECRET
  );
}

async function computeHmacHex(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createLocalAdminToken(email: string): Promise<string> {
  const secret = process.env.LOCAL_ADMIN_SECRET || "";
  const sig = await computeHmacHex(email.toLowerCase(), secret);
  return `${email.toLowerCase()}.${sig}`;
}

export async function verifyLocalAdminToken(
  token: string | undefined
): Promise<boolean> {
  if (!token || !isLocalAdminEnabled()) return false;
  const expectedEmail = (process.env.LOCAL_ADMIN_EMAIL || "").toLowerCase();
  const expectedToken = await createLocalAdminToken(expectedEmail);
  if (token.length !== expectedToken.length) return false;

  let diff = 0;
  for (let i = 0; i < token.length; i++) {
    diff |= token.charCodeAt(i) ^ expectedToken.charCodeAt(i);
  }
  return diff === 0;
}
