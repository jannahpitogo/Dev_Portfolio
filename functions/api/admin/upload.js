import { error, json } from "../../_lib/http.js";

const MAX_BYTES = 5 * 1024 * 1024;

const ascii = (bytes, start, end) => String.fromCharCode(...bytes.subarray(start, end));

// Works out the real format from the file's first bytes. The browser-supplied type and
// name are ignored. Anything else (SVG, HTML, GIF...) gets null.
function detectImageType(bytes) {
  if (bytes.length < 16) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if ([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => bytes[i] === b)) return "png";
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "webp";
  if (ascii(bytes, 4, 8) === "ftyp") {
    // ISO box: major brand at 8, then compatible brands up to the box size.
    const boxSize = Math.min((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3], bytes.length, 64);
    const brands = [ascii(bytes, 8, 12)];
    for (let i = 16; i + 4 <= boxSize; i += 4) brands.push(ascii(bytes, i, i + 4));
    if (brands.includes("avif") || brands.includes("avis")) return "avif";
  }
  return null;
}

const CONTENT_TYPES = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" };

export async function onRequestPost({ request, env }) {
  if (!env.IMAGES) return error("Image storage is not configured.", 503);

  // Refuse before reading the body when the declared size is already too big.
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > MAX_BYTES + 64 * 1024) return error("Images must be 5 MB or smaller.", 413);

  let form;
  try {
    form = await request.formData();
  } catch {
    return error("Invalid upload.", 400);
  }

  const file = form.get("file");
  if (!file || typeof file === "string") return error("No file received.", 400);
  if (file.size > MAX_BYTES) return error("Images must be 5 MB or smaller.", 413);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const ext = detectImageType(bytes);
  if (!ext) return error("Only JPEG, PNG, WebP or AVIF images are allowed.", 415);

  const id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const key = `${id}.${ext}`;
  await env.IMAGES.put(key, bytes, { httpMetadata: { contentType: CONTENT_TYPES[ext] } });

  return json({ url: `/api/img/${key}` }, 201);
}

export const onRequest = () => error("Method not allowed", 405);
