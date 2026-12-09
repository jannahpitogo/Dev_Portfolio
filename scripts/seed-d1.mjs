// Copies the bundled project data into D1. Safe to run more than once:
// rows whose slug already exists are left alone (INSERT OR IGNORE).
//
//   node scripts/seed-d1.mjs           -> local database (.wrangler/)
//   node scripts/seed-d1.mjs --remote  -> the real Cloudflare database
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getYouTubeVideoId } from "../src/lib/youtube.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (file) => JSON.parse(readFileSync(join(root, file), "utf8"));

const tech = readJson("src/data/projects_tech.json");
const creative = readJson("src/data/projects_creative.json");
const videos = readJson("src/data/videos.json");

const rows = [
  ...tech.map((p, i) => ({ slug: p.slug, category: "dev", section: "main", title: p.title, order: i, data: p })),
  ...creative.map((p, i) => ({ slug: p.slug, category: "creative", section: "main", title: p.title, order: i, data: p })),
  ...["shorts", "long"].flatMap((section) =>
    videos[section].map((v, i) => {
      const id = getYouTubeVideoId(v.url);
      if (!id) throw new Error(`Not a YouTube URL: ${v.url}`);
      const slug = `${section}-${id.toLowerCase().replace(/_/g, "-")}`;
      return { slug, category: "creative", section, title: v.title, order: i, data: { ...v, slug } };
    }),
  ),
];

const sql = (value) => (typeof value === "number" ? String(value) : `'${String(value).replace(/'/g, "''")}'`);

const statements = rows.map(
  (r) =>
    `INSERT OR IGNORE INTO projects (slug, category, section, title, sort_order, data) VALUES (${[
      r.slug,
      r.category,
      r.section,
      r.title,
      r.order,
      JSON.stringify(r.data),
    ]
      .map(sql)
      .join(", ")});`,
);

const outDir = join(root, ".wrangler");
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "seed.sql");
writeFileSync(file, statements.join("\n") + "\n");

const remote = process.argv.includes("--remote");
console.log(`Seeding ${rows.length} rows into the ${remote ? "REMOTE" : "local"} database...`);
execFileSync("npx", ["wrangler", "d1", "execute", "portfolio-db", remote ? "--remote" : "--local", "--file", file], {
  cwd: root,
  stdio: "inherit",
});
