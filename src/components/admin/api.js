// Small fetch wrapper for the admin API. Throws an Error carrying the server's message
// and the HTTP status (err.status === 401 means the session ended).
export async function api(path, { method = "GET", body, form } = {}) {
  const init = { method, credentials: "same-origin", headers: {} };

  if (form) {
    init.body = form; // the browser sets the multipart boundary
  } else if (method !== "GET") {
    // Writes always send JSON: the server refuses any other content type (CSRF guard).
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body ?? {});
  }

  const res = await fetch(path, init);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status}).`);
    err.status = res.status;
    throw err;
  }
  return data;
}

const MAX_IMAGE_SIDE = 2000;

// Shrinks the image to at most 2000px on its longest side and re-encodes it as WebP
// (JPEG on browsers that cannot encode WebP), then uploads it. Returns the image URL.
export async function uploadImage(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("That file could not be read as an image.");
  }

  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let blob = null;
  for (const type of ["image/webp", "image/jpeg"]) {
    blob = await new Promise((resolve) => canvas.toBlob(resolve, type, 0.85));
    if (blob?.type === type) break;
  }
  if (!blob) throw new Error("This browser could not convert the image.");

  const form = new FormData();
  form.append("file", blob, blob.type === "image/webp" ? "image.webp" : "image.jpg");
  const { url } = await api("/api/admin/upload", { method: "POST", form });
  return url;
}
