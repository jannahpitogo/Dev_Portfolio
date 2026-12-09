import { error, json, readJson } from "../../../_lib/http.js";
import { allRows, getRow, purgePublicCache } from "../../../_lib/projects.js";
import { isValidPlacement, validateProject } from "../../../_lib/validate.js";

// Every project, with ids, for the dashboard (uncached, unlike /api/projects).
export async function onRequestGet({ env }) {
  return json({ projects: await allRows(env) });
}

// Body: { category, section, ...fields }
export async function onRequestPost({ request, env }) {
  const { body, response } = await readJson(request);
  if (response) return response;

  const { category, section } = body;
  if (!isValidPlacement(category, section)) return error("Unknown category or section.", 400);

  const { value, error: message } = validateProject(category, section, body);
  if (message) return error(message, 400);

  const taken = await env.DB.prepare("SELECT 1 FROM projects WHERE slug = ?").bind(value.slug).first();
  if (taken) return error(`The slug "${value.slug}" is already used.`, 409);

  // New projects go to the end of their section.
  const result = await env.DB.prepare(
    `INSERT INTO projects (slug, category, section, title, sort_order, data)
     VALUES (?1, ?2, ?3, ?4,
       (SELECT COALESCE(MAX(sort_order), -1) + 1 FROM projects WHERE category = ?2 AND section = ?3), ?5)`,
  )
    .bind(value.slug, category, section, value.title, JSON.stringify(value))
    .run();

  await purgePublicCache(request);
  return json({ project: await getRow(env, result.meta.last_row_id) }, 201);
}

export const onRequest = () => error("Method not allowed", 405);
