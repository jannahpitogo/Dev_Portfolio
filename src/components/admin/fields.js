import { getYouTubeVideoId } from "../../lib/youtube.js";

// Form layout per project type. `name` is a dotted path into the project's data.
// Kinds: text (default), textarea, url, image, images (gallery), tags (comma list), lines (one per line).
const videoFields = [
  { name: "title", label: "Title", required: true },
  { name: "url", label: "YouTube URL", kind: "url", required: true, placeholder: "https://youtu.be/..." },
];

export const FIELDS = {
  "dev/main": [
    { name: "title", label: "Title", required: true },
    { name: "link", label: "Link", kind: "url", placeholder: "https://..." },
    { name: "category", label: "Category label", placeholder: "Web Development" },
    { name: "hero.image", label: "Hero image", kind: "image", required: true },
    { name: "hero.alt", label: "Hero image description (alt text)" },
    { name: "overview", label: "Overview", kind: "textarea" },
    { name: "technologies", label: "Technologies", kind: "tags", placeholder: "React, Tailwind CSS" },
  ],
  "creative/main": [
    { name: "title", label: "Title", required: true },
    { name: "type", label: "Types", kind: "tags", placeholder: "Branding, Social Media" },
    { name: "tools", label: "Tools", kind: "tags", placeholder: "Adobe Photoshop, Canva" },
    { name: "date", label: "Date", placeholder: "2025" },
    { name: "hero.description", label: "Tagline (under the title on the project page)", kind: "textarea", rows: 2 },
    { name: "description", label: "Description", kind: "textarea" },
    { name: "overview", label: "Overview", kind: "textarea" },
    { name: "problem", label: "Problem", kind: "textarea" },
    { name: "solution", label: "Solution", kind: "textarea" },
    { name: "process", label: "Process (one step per line)", kind: "lines", rows: 8 },
    { name: "outcome", label: "Outcome", kind: "textarea" },
    { name: "hero.image", label: "Hero image", kind: "image", required: true },
    { name: "hero.alt", label: "Hero image description (alt text)" },
    { name: "images", label: "Gallery images", kind: "images" },
  ],
  "creative/shorts": videoFields,
  "creative/long": videoFields,
};

export const getPath = (obj, path) => path.split(".").reduce((node, key) => node?.[key], obj);

function setPath(obj, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  let node = obj;
  for (const key of keys) node = node[key] ??= {};
  node[last] = value;
}

// Project data -> flat form state (lists become editable text).
export function toFormState(fields, data) {
  data ??= {};
  const state = { slug: data.slug || "" };
  for (const field of fields) {
    const value = getPath(data, field.name);
    if (field.kind === "images") state[field.name] = Array.isArray(value) ? value : [];
    else if (field.kind === "tags") state[field.name] = Array.isArray(value) ? value.join(", ") : value || "";
    else if (field.kind === "lines") state[field.name] = Array.isArray(value) ? value.join("\n") : value || "";
    else state[field.name] = value || "";
  }
  return state;
}

// Flat form state -> request body.
export function toPayload(fields, state) {
  const body = { slug: state.slug.trim() };
  for (const field of fields) {
    let value = state[field.name];
    if (field.kind === "tags") value = value.split(",").map((s) => s.trim()).filter(Boolean);
    else if (field.kind === "lines") value = value.split("\n").map((s) => s.trim()).filter(Boolean);
    else if (field.kind !== "images") value = value.trim();
    setPath(body, field.name, value);
  }
  return body;
}

export const slugify = (text) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");

// Suggested slug while creating. Videos use the YouTube id, since titles can repeat.
export function suggestSlug(section, state) {
  if (section === "shorts" || section === "long") {
    const id = getYouTubeVideoId(state.url || "");
    return id ? `${section}-${id.toLowerCase().replace(/_/g, "-")}` : slugify(state.title || "");
  }
  return slugify(state.title || "");
}
