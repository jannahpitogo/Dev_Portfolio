export const MAX_JSON_BYTES = 64 * 1024;

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

export const error = (message, status) => json({ error: message }, status);

// Admin and auth responses must never be cached or indexed.
export function privateHeaders(response) {
  const res = new Response(response.body, response);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("X-Content-Type-Options", "nosniff");
  return res;
}

function allowedOrigins(request, env) {
  const extra = String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return new Set([new URL(request.url).origin, ...extra]);
}

// CSRF guard for every state-changing request: the browser-set Origin header must be
// our own site, and the body type must be one a plain HTML form cannot send cross-site.
// Returns an error Response, or null when the request is allowed.
export function checkWriteRequest(request, env, { multipart = false } = {}) {
  const origin = request.headers.get("Origin");
  if (!origin || !allowedOrigins(request, env).has(origin)) {
    return error("Cross-origin request refused.", 403);
  }

  const type = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  const expected = multipart ? "multipart/form-data" : "application/json";
  if (type !== expected) {
    return error(`Content-Type must be ${expected}.`, 415);
  }
  return null;
}

// Reads a JSON body with a size cap. Returns { body } or { response } on failure.
export async function readJson(request, maxBytes = MAX_JSON_BYTES) {
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > maxBytes) {
    return { response: error("Request is too large.", 413) };
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > maxBytes) {
    return { response: error("Request is too large.", 413) };
  }
  if (!text) return { body: {} };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    return { body };
  } catch {
    return { response: error("Invalid JSON.", 400) };
  }
}

export function clientIp(request) {
  return request.headers.get("CF-Connecting-IP") || "unknown";
}
