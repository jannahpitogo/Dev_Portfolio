import {
  MAX_FAILED_LOGINS,
  clearFailures,
  configError,
  constantTimeEqual,
  createSessionCookie,
  recentFailures,
  recordFailure,
} from "../../_lib/auth.js";
import { checkWriteRequest, clientIp, error, json, privateHeaders, readJson } from "../../_lib/http.js";

const FAILURE_DELAY_MS = 1000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function handle({ request, env }) {
  const refused = checkWriteRequest(request, env);
  if (refused) return refused;

  const problem = configError(env);
  if (problem) {
    console.error(`Admin login disabled: ${problem}`);
    return error("Admin login is not configured.", 503);
  }

  const ip = clientIp(request);
  if ((await recentFailures(env, ip)) >= MAX_FAILED_LOGINS) {
    return error("Too many attempts. Try again in 15 minutes.", 429);
  }

  const { body, response } = await readJson(request, 4096);
  if (response) return response;

  const password = typeof body.password === "string" ? body.password : "";
  if (!(await constantTimeEqual(password, env.ADMIN_PASSWORD))) {
    await recordFailure(env, ip);
    await sleep(FAILURE_DELAY_MS);
    return error("Wrong password.", 401);
  }

  await clearFailures(env, ip);
  return json({ ok: true }, 200, { "Set-Cookie": await createSessionCookie(env) });
}

export async function onRequestPost(context) {
  return privateHeaders(await handle(context));
}

export const onRequest = () => privateHeaders(error("Method not allowed", 405));
