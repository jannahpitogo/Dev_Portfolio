import { clearSessionCookie } from "../../_lib/auth.js";
import { checkWriteRequest, error, json, privateHeaders } from "../../_lib/http.js";

export async function onRequestPost({ request, env }) {
  const refused = checkWriteRequest(request, env);
  if (refused) return privateHeaders(refused);
  return privateHeaders(json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() }));
}

export const onRequest = () => privateHeaders(error("Method not allowed", 405));
