import { isAuthenticated } from "../../_lib/auth.js";
import { checkWriteRequest, error, privateHeaders } from "../../_lib/http.js";

// Guards every /api/admin/* route: a valid session, plus the CSRF checks on writes.
export async function onRequest({ request, env, next }) {
  let response;
  try {
    if (!(await isAuthenticated(request, env))) {
      response = error("Not logged in.", 401);
    } else if (request.method !== "GET" && request.method !== "HEAD") {
      const isUpload = new URL(request.url).pathname === "/api/admin/upload";
      response = checkWriteRequest(request, env, { multipart: isUpload }) || (await next());
    } else {
      response = await next();
    }
  } catch (err) {
    console.error(err);
    response = error("Something went wrong.", 500);
  }
  return privateHeaders(response);
}
