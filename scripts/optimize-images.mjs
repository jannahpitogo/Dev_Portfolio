// Resizes and converts site images to WebP, then updates references in src/.
// Usage: node scripts/optimize-images.mjs        (apply)
//        node scripts/optimize-images.mjs --dry  (report only)
// Safe to re-run: images already within their width and size budget are skipped.
import sharp from "sharp";
import { readdir, readFile, writeFile, stat, unlink, rename } from "node:fs/promises";
import path from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

// dir (relative to ROOT), max width in px, size budget in bytes, recursive?
const RULES = [
  { dir: "public/images/projects", maxWidth: 1600, budget: 250_000 },
  { dir: "public/images", maxWidth: 800, budget: 80_000 },
  { dir: "src/assets/icons", maxWidth: 128, budget: 15_000, recursive: true },
  { dir: "src/assets", maxWidth: 600, budget: 80_000, only: ["jannah.webp"] },
];
const QUALITY = 78;
const INPUT_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

async function listFiles(dir, recursive) {
  const entries = await readdir(path.join(ROOT, dir), { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (recursive) files.push(...(await listFiles(rel, true)));
    } else if (INPUT_EXT.has(path.extname(e.name).toLowerCase())) {
      files.push(rel);
    }
  }
  return files;
}

async function srcFiles(dir = "src") {
  const out = [];
  for (const e of await readdir(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await srcFiles(rel)));
    else if (/\.(jsx?|tsx?|json|css)$/.test(e.name) && !e.name.startsWith("routeTree")) out.push(rel);
  }
  return out;
}

const renames = []; // [oldRelToDir, newRelToDir] e.g. ["projects/bc1.png", "projects/bc1.webp"]
let before = 0;
let after = 0;

for (const rule of RULES) {
  for (const file of await listFiles(rule.dir, rule.recursive)) {
    if (rule.only && !rule.only.includes(path.basename(file))) continue;
    // public/images/projects is handled by its own rule
    if (rule.dir === "public/images" && file.startsWith("public/images/projects")) continue;

    const abs = path.join(ROOT, file);
    const { size } = await stat(abs);
    const { width } = await sharp(abs).metadata();
    const ext = path.extname(file).toLowerCase();
    if (size <= rule.budget && width <= rule.maxWidth) continue;

    const buf = await sharp(abs)
      .rotate()
      .resize({ width: rule.maxWidth, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 })
      .toBuffer();

    if (buf.length >= size) {
      console.log(`skip  ${file} (no gain)`);
      continue;
    }

    const outAbs = abs.slice(0, -ext.length) + ".webp";
    before += size;
    after += buf.length;
    console.log(
      `${(size / 1024).toFixed(0).padStart(6)} KB -> ${(buf.length / 1024).toFixed(0).padStart(5)} KB  ${file}${ext !== ".webp" ? " -> .webp" : ""}`,
    );
    if (DRY) continue;

    const tmp = outAbs + ".tmp";
    await writeFile(tmp, buf);
    await rename(tmp, outAbs);
    if (ext !== ".webp") {
      await unlink(abs);
      const parts = file.split(path.sep);
      // match on the last two path segments, e.g. "projects/bc1.png" or "creative/canva.png"
      const tail = parts.slice(-2).join("/");
      renames.push([tail, tail.slice(0, -ext.length) + ".webp"]);
    }
  }
}

if (!DRY && renames.length) {
  for (const f of await srcFiles()) {
    const abs = path.join(ROOT, f);
    let text = await readFile(abs, "utf8");
    let changed = false;
    for (const [from, to] of renames) {
      if (text.includes(from)) {
        text = text.split(from).join(to);
        changed = true;
      }
    }
    if (changed) {
      await writeFile(abs, text);
      console.log(`updated references in ${f}`);
    }
  }
}

console.log(
  `\n${DRY ? "[dry run] " : ""}Total: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`,
);
