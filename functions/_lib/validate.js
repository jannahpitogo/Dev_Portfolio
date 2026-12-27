import { getVideoEmbed, SUPPORTED_VIDEOS } from "../../src/lib/video.js";

export const SECTIONS = {
  dev: ["main"],
  creative: ["main", "shorts", "long"],
};

export const SLUG_PATTERN = /^[a-z0-9-]{1,80}$/;
export const RESERVED_SLUGS = new Set(["admin", "api", "services", "tech", "projects"]);

// Uploaded images: /api/img/<32 hex chars>.<ext>
export const IMAGE_KEY_PATTERN = /^[0-9a-f]{32}\.(?:webp|jpg|png|avif)$/;
const UPLOADED_IMAGE = /^\/api\/img\/([0-9a-f]{32}\.(?:webp|jpg|png|avif))$/;
// Images already shipped with the site in public/images/.
const BUNDLED_IMAGE = /^\/images\/[\w-]+(?:\/[\w-]+)*\.(?:webp|jpe?g|png|avif|gif)$/i;

const LIMITS = {
  title: 150,
  short: 200,
  url: 500,
  text: 5000,
  tag: 60,
  tags: 20,
  step: 1000,
  steps: 40,
  images: 30,
};

class ValidationError extends Error {}

const fail = (message) => {
  throw new ValidationError(message);
};

function text(value, field, max, { required = false } = {}) {
  if (value === undefined || value === null) value = "";
  if (typeof value !== "string") fail(`${field} must be text.`);
  const trimmed = value.trim();
  if (required && !trimmed) fail(`${field} is required.`);
  if (trimmed.length > max) fail(`${field} must be at most ${max} characters.`);
  return trimmed;
}

function list(value, field, maxItems, maxEach) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) fail(`${field} must be a list.`);
  if (value.length > maxItems) fail(`${field} can have at most ${maxItems} items.`);
  return value.map((item, i) => text(item, `${field} #${i + 1}`, maxEach)).filter(Boolean);
}

function httpsUrl(value, field, { required = false } = {}) {
  const raw = text(value, field, LIMITS.url, { required });
  if (!raw) return "";
  let url;
  try {
    url = new URL(raw);
  } catch {
    fail(`${field} must be a valid URL.`);
  }
  if (url.protocol !== "https:") fail(`${field} must start with https://`);
  return url.href;
}

export function isImageUrl(value) {
  if (UPLOADED_IMAGE.test(value) || BUNDLED_IMAGE.test(value)) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function image(value, field, { required = false } = {}) {
  const raw = text(value, field, LIMITS.url, { required });
  if (raw && !isImageUrl(raw)) fail(`${field} must be an uploaded image or an https:// URL.`);
  return raw;
}

function videoUrl(value, field) {
  const raw = httpsUrl(value, field, { required: true });
  if (!getVideoEmbed(raw)) fail(`${field} must be a video link (${SUPPORTED_VIDEOS}).`);
  return raw;
}

export function slug(value) {
  const s = text(value, "Slug", 80, { required: true });
  if (!SLUG_PATTERN.test(s)) fail("Slug may only use lowercase letters, numbers and hyphens.");
  if (RESERVED_SLUGS.has(s)) fail(`"${s}" is reserved. Pick another slug.`);
  return s;
}

const shapes = {
  "dev/main": (b) => ({
    title: text(b.title, "Title", LIMITS.title, { required: true }),
    link: httpsUrl(b.link, "Link"),
    category: text(b.category, "Category label", LIMITS.tag),
    hero: {
      image: image(b.hero?.image, "Hero image", { required: true }),
      alt: text(b.hero?.alt, "Hero alt text", LIMITS.short),
    },
    overview: text(b.overview, "Overview", LIMITS.text),
    technologies: list(b.technologies, "Technologies", LIMITS.tags, LIMITS.tag),
  }),

  "creative/main": (b) => {
    const images = list(b.images, "Gallery images", LIMITS.images, LIMITS.url);
    images.forEach((src, i) => image(src, `Gallery image #${i + 1}`));
    return {
      title: text(b.title, "Title", LIMITS.title, { required: true }),
      type: list(b.type, "Types", LIMITS.tags, LIMITS.tag),
      tools: list(b.tools, "Tools", LIMITS.tags, LIMITS.tag),
      date: text(b.date, "Date", 40),
      description: text(b.description, "Description", LIMITS.text),
      overview: text(b.overview, "Overview", LIMITS.text),
      problem: text(b.problem, "Problem", LIMITS.text),
      solution: text(b.solution, "Solution", LIMITS.text),
      process: list(b.process, "Process", LIMITS.steps, LIMITS.step),
      outcome: text(b.outcome, "Outcome", LIMITS.text),
      hero: {
        image: image(b.hero?.image, "Hero image", { required: true }),
        alt: text(b.hero?.alt, "Hero alt text", LIMITS.short),
        description: text(b.hero?.description, "Tagline", LIMITS.text),
      },
      images,
    };
  },

  "creative/shorts": (b) => ({
    title: text(b.title, "Title", LIMITS.title, { required: true }),
    url: videoUrl(b.url, "Video URL"),
  }),
};
shapes["creative/long"] = shapes["creative/shorts"];

// Drops fields the request did not send, so a form that shows only some fields
// never blanks out the rest of a stored project when it is edited.
function onlyProvided(value, body) {
  const out = {};
  for (const [key, cleaned] of Object.entries(value)) {
    if (body[key] === undefined) continue;
    if (key === "hero") {
      out.hero = Object.fromEntries(Object.entries(cleaned).filter(([k]) => body.hero?.[k] !== undefined));
    } else {
      out[key] = cleaned;
    }
  }
  return out;
}

export function isValidPlacement(category, section) {
  return Boolean(SECTIONS[category]?.includes(section));
}

// Returns { value } with only the known, cleaned fields, or { error } with a message for the admin.
export function validateProject(category, section, body) {
  try {
    if (!isValidPlacement(category, section)) fail("Unknown category or section.");
    const value = onlyProvided(shapes[`${category}/${section}`](body), body);
    value.slug = slug(body.slug);
    return { value };
  } catch (err) {
    if (err instanceof ValidationError) return { error: err.message };
    throw err;
  }
}

// Every uploaded-image key referenced anywhere in a project's data.
export function imageKeys(data) {
  const keys = new Set();
  const walk = (node) => {
    if (typeof node === "string") {
      const match = node.match(UPLOADED_IMAGE);
      if (match) keys.add(match[1]);
    } else if (node && typeof node === "object") {
      Object.values(node).forEach(walk);
    }
  };
  walk(data);
  return keys;
}
