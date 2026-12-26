# Admin Dashboard: Full Plan

Goal: a password-protected `/admin` dashboard where you add projects without editing code.

**Decisions made**
- Storage: Cloudflare D1 (database), plus R2 for uploaded images
- Auth: one admin password, checked server-side
- Categories: **Dev** or **Creative**. Creative has three sections: **Main** ("Design that tells stories"), **Shorts**, **Long form**

**Current state**
- Projects live in `src/data/projects_tech.json` and `src/data/projects_creative.json`
- Shorts and long-form videos are hardcoded arrays in `src/components/video.jsx`
- Everything is bundled at build time
- The only backend is `functions/api/contact.js` (Cloudflare Pages Function)

---

## Step 0: Safety first
- [ ] Add `.dev.vars` and `.wrangler` to `.gitignore` (currently only `*.local` is ignored, so local secrets could be committed)

## Step 1: Cloudflare setup (you do this)
- [ ] `wrangler d1 create portfolio-db`
- [ ] `wrangler r2 bucket create portfolio-images`
- [ ] Add bindings: D1 as `DB`, R2 as `IMAGES` (in `wrangler.toml` and the Pages dashboard)
- [ ] Set secrets `ADMIN_PASSWORD` (16+ characters) and `SESSION_SECRET` (random 32+ bytes) in Pages. For local use, put them in `.dev.vars`
- [ ] Optional second layer: Cloudflare Access on `/admin*` and `/api/admin/*`

## Step 2: Database
- [ ] `migrations/0001_projects.sql`
  - `projects(id, slug UNIQUE, category, section, title, sort_order, data JSON, created_at, updated_at)`
  - `login_attempts(ip, ts)`
- [ ] `scripts/seed-d1.mjs`: imports the existing JSON and the `video.jsx` arrays. It is idempotent (`INSERT OR IGNORE` on slug)

## Step 3: Backend (Pages Functions)
Shared helpers in `functions/_lib/`: `auth.js`, `validate.js`, `http.js`

| Route | Purpose |
|---|---|
| `GET /api/projects` | Public. Returns `{dev, creative: {main, shorts, long}}` and is edge-cached for 60s |
| `GET /api/img/:key` | Serves R2 images with fixed content-type and `nosniff` |
| `POST /api/auth/login` | Checks password, sets the session cookie, rate-limits attempts |
| `POST /api/auth/logout`, `GET /api/auth/me` | Session management |
| `POST/PUT/DELETE /api/admin/projects` | Create, edit, delete. Deleting also removes the project's R2 images |
| `POST /api/admin/upload` | Image upload |
| `functions/api/admin/_middleware.js` | Guards every admin route |

## Step 4: Security rules (built into Step 3)
1. **Brute force:** max 5 failed logins per IP per 15 min, then 429, plus a delay on failure
2. **Cookie:** `__Host-` prefix, HttpOnly, Secure, SameSite=Strict, HMAC-signed, expires in 12h
3. **Password compare:** constant-time
4. **CSRF:** require a matching `Origin` and an `application/json` or multipart content type on writes
5. **URL validation (server-side):** `https:` only. Video fields must be YouTube hosts. Image fields must be our `/api/img/` keys or `https:`
6. **Uploads:** JPEG, PNG, WebP or AVIF only, verified by magic bytes. No SVG. 5 MB cap. Random server-made filenames
7. **SQL:** parameterized queries only
8. **Slugs:** must match `^[a-z0-9-]{1,80}$`. Reserved: `admin`, `api`, `services`, `tech`, `projects`
9. **Limits:** per-field length limits and a max JSON size
10. **Headers:** `/admin` is `noindex`. Admin responses use `Cache-Control: no-store`

## Step 5: Admin UI
- [ ] `src/routes/admin.jsx` and `src/components/admin/*`
- [ ] Login screen, then dashboard
- [ ] Category toggle: **Dev** / **Creative**
- [ ] Creative shows section tabs: **Main** / **Shorts** / **Long form**
- [ ] Forms per type:
  - **Dev:** title, slug, link, category label, hero image, overview, technologies
  - **Creative Main:** title, slug, types, tools, date, description, overview, problem, solution, process, outcome, hero image, gallery images
  - **Shorts / Long form:** title and YouTube URL
- [ ] Image upload resizes (max ~2000px) and converts to WebP in the browser before upload
- [ ] Project list with edit and delete
- [ ] Hide Nav, Footer and ThemeToggle on `/admin` (`__root.jsx`), and add an `/admin` case in `nav.jsx`

## Step 6: Connect the public site
- [ ] `useProjects()` hook. It starts with the bundled JSON (no loading flash, and it works if the API is down), then refreshes from `/api/projects`
- [ ] Update `work.jsx` and `video.jsx` (remove the hardcoded arrays)
- [ ] Convert `$slug.jsx` and `tech.$slug.jsx` to route loaders with proper `notFound` handling, so new projects get working pages

## Step 7: Dev workflow
- [ ] Vite proxy from `/api` to `wrangler pages dev`
- [ ] Update the stale README (it still mentions `src/data/projects.json`)

## Step 8: Testing
1. Seed the database. The public site should look identical to before
2. No cookie means 401 on every `/api/admin/*` route
3. 6 wrong passwords gives 429
4. Forged or expired cookies and cross-origin POSTs are rejected
5. With curl, try a `javascript:` URL, a non-YouTube video URL, an SVG upload, an oversized file, and a duplicate or reserved slug. All must be rejected
6. Add one project each in Dev, Creative Main, Shorts and Long form. Each should appear in the right section
7. Delete a project: it disappears and its images are removed from R2
8. `git status` shows `.dev.vars` and `.wrangler` ignored. `npm run build` and `npm run lint` pass

## Trade-offs to know
- Public pages now depend on an API call (softened by the bundled-JSON fallback and edge caching)
- Simpler alternative: commit JSON to GitHub through the API instead of using a database. It was not chosen, but is worth knowing about for a rarely-updated portfolio
- Unrelated bug: `work.jsx` links to `/projects`, which has no route. It is not part of this plan
