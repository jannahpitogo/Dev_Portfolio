# Dev Portfolio

A personal developer portfolio built with Vite, React 19, and TanStack React Router.

The app showcases a hero section, about content, technology stack icons, and dev and creative project galleries. Projects are managed from a password-protected `/admin` dashboard and stored in Cloudflare D1, with uploaded images in R2.

## Features

- Responsive portfolio landing page
- Client-side routing with `@tanstack/react-router`
- Hero section with introduction and live CTA buttons
- About section with personal summary and profile image
- Tech stack section using `tech-stack-icons` plus local image icons
- Work section rendering dev projects, creative projects, shorts and long-form videos from `/api/projects`
- `/admin` dashboard to add, edit and delete projects without touching code
- Local asset imports for images and icons

## Built With

- Vite
- React 19
- `@tanstack/react-router`
- `tech-stack-icons`
- Cloudflare Pages Functions, D1 and R2
- ESLint

## Project Structure

- `src/main.jsx` — app entry, router provider, global CSS import
- `src/routes/__root.jsx` — root layout and navigation
- `src/routes/index.jsx` — homepage content, stack, work cards
- `src/routes/admin.jsx`, `src/components/admin/` — admin dashboard
- `src/lib/projects.js` — `useProjects()`: bundled data first, then live data from `/api/projects`
- `src/data/projects_tech.json`, `projects_creative.json`, `videos.json` — bundled fallback data and the seed source
- `functions/api/` — Pages Functions (public API, auth, admin API, image serving, contact form)
- `functions/_lib/` — shared auth, validation and HTTP helpers
- `migrations/` — D1 schema
- `scripts/seed-d1.mjs` — copies the bundled JSON into D1 (safe to re-run)
- `src/assets/` — image assets used in the app
- `src/index.css` — global styling and layout rules

## Getting Started

### Install dependencies

```bash
npm install
```

### Run locally

The site alone (projects come from the bundled JSON):

```bash
npm run dev
```

With the API and admin dashboard, create `.dev.vars` (git-ignored):

```
ADMIN_PASSWORD=at-least-16-characters
SESSION_SECRET=output-of-openssl-rand-hex-32
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Then, once:

```bash
npm run build          # wrangler serves dist/ alongside the functions
npm run db:migrate     # create the local D1 tables
npm run db:seed        # copy the bundled projects in
```

and in two terminals:

```bash
npm run dev:api        # Pages Functions on :8788, with local D1/R2 in .wrangler/
npm run dev            # Vite on :5173, proxies /api to :8788
```

Open http://localhost:5173/admin. Use Chrome or Firefox locally: the session cookie is `Secure`, which some browsers refuse on plain `http://localhost`.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Deploying the admin dashboard

1. `npx wrangler login`
2. `npx wrangler d1 create portfolio-db` and put the printed `database_id` in `wrangler.toml`
3. `npx wrangler r2 bucket create portfolio-images`
4. In the Pages project settings, add the secrets `ADMIN_PASSWORD` (16+ characters) and `SESSION_SECRET` (32+ random characters)
5. `npm run db:migrate:remote` and `npm run db:seed:remote`
6. Deploy. The D1 (`DB`) and R2 (`IMAGES`) bindings come from `wrangler.toml`

To log out every session at once, change `SESSION_SECRET`.

## Notes

- Project cards come from D1 through `/api/projects`. The bundled JSON in `src/data/` is shown first and used if the API is unreachable; it is not updated by the dashboard.
- Images in `src/assets/` are imported by React components instead of referenced by raw strings.
- The app uses modern React routing and a component-based section layout.

## Contact

If you want to connect with the developer, the site includes an email contact in the about section.
