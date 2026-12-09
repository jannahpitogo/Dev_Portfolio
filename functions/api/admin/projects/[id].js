import { error, json, readJson } from "../../../_lib/http.js";
import { deleteUnusedImages, getRow, purgePublicCache, removedImageKeys } from "../../../_lib/projects.js";
import { imageKeys, validateProject } from "../../../_lib/validate.js";

function parseId(params) {
  const id = Number(params.id);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

// Category and section are fixed once a project exists; everything else can change.
export async function onRequestPut({ request, env, params }) {
  const id = parseId(params);
  const existing = id && (await getRow(env, id));
  if (!existing) return error("Project not found.", 404);

  const { body, response } = await readJson(request);
  if (response) return response;

  const { value, error: message } = validateProject(existing.category, existing.section, body);
  if (message) return error(message, 400);

  const taken = await env.DB.prepare("SELECT 1 FROM projects WHERE slug = ? AND id != ?").bind(value.slug, id).first();
  if (taken) return error(`The slug "${value.slug}" is already used.`, 409);

  // Keep fields the dashboard does not edit (for example a dev project's docs).
  const data = { ...existing.data, ...value };
  if (existing.data.hero || value.hero) data.hero = { ...existing.data.hero, ...value.hero };

  await env.DB.prepare(
    "UPDATE projects SET slug = ?, title = ?, data = ?, updated_at = datetime('now') WHERE id = ?",
  )
    .bind(value.slug, value.title, JSON.stringify(data), id)
    .run();

  await deleteUnusedImages(env, removedImageKeys(existing.data, data));
  await purgePublicCache(request);
  return json({ project: await getRow(env, id) });
}

export async function onRequestDelete({ request, env, params }) {
  const id = parseId(params);
  const existing = id && (await getRow(env, id));
  if (!existing) return error("Project not found.", 404);

  await env.DB.prepare("DELETE FROM projects WHERE id = ?").bind(id).run();
  const removedImages = await deleteUnusedImages(env, imageKeys(existing.data));
  await purgePublicCache(request);
  return json({ ok: true, removedImages });
}

export const onRequest = () => error("Method not allowed", 405);
