import { isAuthenticated } from "../../_lib/auth.js";
import { error, json, privateHeaders } from "../../_lib/http.js";

export async function onRequestGet({ request, env }) {
  return privateHeaders(json({ authenticated: await isAuthenticated(request, env) }));
}

export const onRequest = () => privateHeaders(error("Method not allowed", 405));
