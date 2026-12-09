// Admin session: a stateless, HMAC-signed cookie. Value: "<expiresMs>.<nonce>.<signature>".
// To log out every session at once, change SESSION_SECRET.

export const SESSION_COOKIE = "__Host-admin_session";
export const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

export const MAX_FAILED_LOGINS = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;

const encoder = new TextEncoder();

const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
}

// Compares two strings without leaking, through timing, how much of them matched.
// Hashing first makes both inputs the same length.
export async function constantTimeEqual(a, b) {
  const [x, y] = await Promise.all([sha256(String(a)), sha256(String(b))]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  return toHex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

// Refuses to run with missing or weak secrets rather than silently accepting logins.
export function configError(env) {
  if (!env.DB) return "Database binding DB is missing.";
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 16) return "ADMIN_PASSWORD must be set (16+ characters).";
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32) return "SESSION_SECRET must be set (32+ characters).";
  return null;
}

export async function createSessionCookie(env) {
  const expires = Date.now() + SESSION_TTL_MS;
  const nonce = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const payload = `${expires}.${nonce}`;
  const value = `${payload}.${await hmac(env.SESSION_SECRET, payload)}`;
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_TTL_MS / 1000}`;
}

export const clearSessionCookie = () => `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

function readCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index !== -1 && part.slice(0, index).trim() === name) return part.slice(index + 1).trim();
  }
  return null;
}

// True only for an unexpired cookie whose signature matches.
export async function isAuthenticated(request, env) {
  if (configError(env)) return false;
  const value = readCookie(request, SESSION_COOKIE);
  const match = value?.match(/^(\d{13})\.([0-9a-f]{32})\.([0-9a-f]{64})$/);
  if (!match) return false;

  const [, expires, nonce, signature] = match;
  const expected = await hmac(env.SESSION_SECRET, `${expires}.${nonce}`);
  if (!(await constantTimeEqual(signature, expected))) return false;
  return Number(expires) > Date.now();
}

// Brute-force limit: count this IP's failed logins inside the window.
export async function recentFailures(env, ip) {
  const since = Date.now() - LOGIN_WINDOW_MS;
  await env.DB.prepare("DELETE FROM login_attempts WHERE ts < ?").bind(since).run();
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ? AND ts >= ?")
    .bind(ip, since)
    .first();
  return row?.n ?? 0;
}

export async function recordFailure(env, ip) {
  await env.DB.prepare("INSERT INTO login_attempts (ip, ts) VALUES (?, ?)").bind(ip, Date.now()).run();
}

export async function clearFailures(env, ip) {
  await env.DB.prepare("DELETE FROM login_attempts WHERE ip = ?").bind(ip).run();
}
