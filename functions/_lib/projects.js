import { imageKeys } from "./validate.js";

export const PUBLIC_CACHE_PATH = "/api/projects";

export function parseRow(row) {
  return { ...row, data: JSON.parse(row.data) };
}

export async function allRows(env) {
  const { results } = await env.DB.prepare(
    "SELECT id, slug, category, section, title, sort_order, data, updated_at FROM projects ORDER BY category, section, sort_order, id",
  ).all();
  return results.map(parseRow);
}

export async function getRow(env, id) {
  const row = await env.DB.prepare("SELECT * FROM projects WHERE id = ?").bind(id).first();
  return row ? parseRow(row) : null;
}

// Shape used by the public site: { dev, creative: { main, shorts, long } }
export function toPublic(rows) {
  const out = { dev: [], creative: { main: [], shorts: [], long: [] } };
  for (const row of rows) {
    const item = { ...row.data, slug: row.slug };
    if (row.category === "dev") out.dev.push(item);
    else out.creative[row.section]?.push(item);
  }
  return out;
}

// Drops the edge-cached copy of /api/projects in this data centre so edits show up quickly.
// Other data centres catch up when their 60-second copy expires.
export async function purgePublicCache(request) {
  try {
    await caches.default.delete(new URL(PUBLIC_CACHE_PATH, request.url).href);
  } catch {
    // The Cache API is unavailable in some environments; the 60s expiry still applies.
  }
}

// Deletes uploaded images that no project references any more.
export async function deleteUnusedImages(env, keys) {
  const unused = [];
  for (const key of keys) {
    const row = await env.DB.prepare("SELECT 1 FROM projects WHERE instr(data, ?) > 0 LIMIT 1")
      .bind(`/api/img/${key}`)
      .first();
    if (!row) unused.push(key);
  }
  if (unused.length && env.IMAGES) await env.IMAGES.delete(unused);
  return unused;
}

export function removedImageKeys(before, after) {
  const kept = imageKeys(after);
  return [...imageKeys(before)].filter((key) => !kept.has(key));
}
