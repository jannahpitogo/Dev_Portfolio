import { error, json } from "../_lib/http.js";
import { PUBLIC_CACHE_PATH, allRows, toPublic } from "../_lib/projects.js";

const CACHE_SECONDS = 60;

// The edge keeps its copy for 60s (and admin edits purge it), but browsers must always
// re-ask, so a just-saved change is never hidden behind the visitor's own cache.
function forBrowser(response) {
  const res = new Response(response.body, response);
  res.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return res;
}

// Public list of everything shown on the site, cached at the edge for 60 seconds.
export async function onRequestGet({ request, env, waitUntil }) {
  const cacheKey = new URL(PUBLIC_CACHE_PATH, request.url).href;
  const cache = globalThis.caches?.default;

  const cached = await cache?.match(cacheKey);
  if (cached) return forBrowser(cached);

  if (!env.DB) return error("Projects are unavailable.", 503);

  let rows;
  try {
    rows = await allRows(env);
  } catch (err) {
    console.error(err);
    return error("Projects are unavailable.", 503);
  }

  const response = json(toPublic(rows), 200, {
    "Cache-Control": `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}`,
  });
  if (cache) waitUntil(cache.put(cacheKey, response.clone()));
  return forBrowser(response);
}

export const onRequest = () => error("Method not allowed", 405);
