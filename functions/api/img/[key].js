import { error } from "../../_lib/http.js";
import { IMAGE_KEY_PATTERN } from "../../_lib/validate.js";

// The content type comes from our own extension, never from anything stored with the file.
const TYPES = {
  webp: "image/webp",
  jpg: "image/jpeg",
  png: "image/png",
  avif: "image/avif",
};

export async function onRequestGet({ params, env }) {
  const key = String(params.key || "");
  if (!IMAGE_KEY_PATTERN.test(key) || !env.IMAGES) return error("Not found", 404);

  const object = await env.IMAGES.get(key);
  if (!object) return error("Not found", 404);

  return new Response(object.body, {
    headers: {
      "Content-Type": TYPES[key.split(".").pop()],
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      // Keys are random and never reused, so the file at a key never changes.
      "Cache-Control": "public, max-age=31536000, immutable",
      ETag: object.httpEtag,
    },
  });
}

export const onRequest = () => error("Method not allowed", 405);
