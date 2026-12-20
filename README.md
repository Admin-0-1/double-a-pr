# Double A Public Relations

Professional public relations website. Blogs, media coverage and client portfolios.

## Stack

- **Next.js 16** (App Router) — frontend + server actions
- **Embedded SQLite database** (sql.js / WebAssembly) — runs inside the app, no external database
- **Netlify Blobs** — built-in storage that keeps the database file on Netlify (no setup or account needed)
- **Netlify** — hosting

## Database

The app ships its own database in `lib/db/`. A real SQLite database file is created on first run:

- **Local / self-hosted:** stored at `.data/database.sqlite` (set `DATA_DIR` to change the folder).
- **Netlify:** stored automatically in Netlify Blobs (store `double-a-pr`, key `database.sqlite`). No environment variables or external service are required.

Writes use ETag-checked conditional updates, so concurrent serverless requests cannot overwrite each other.

## Accounts

There is no public sign-up. The admin creates every account from **Admin → Users**.

- On first run the database seeds one admin user from `ADMIN_EMAIL` and `ADMIN_PASSWORD` (defaults: `admin@doubleapr.com` / `ChangeMe!2026`).
- Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Netlify site settings before the first deploy to choose your own login, and change the default password after signing in.
- Admins can add users, set passwords and delete users. Authors can write blogs and submit them for review.

## Local development

```bash
npm install
cp .env.example .env.local   # optional: set your admin email and password
npm run dev
```

## Deploy on Netlify

1. Push this repo to GitHub/GitLab.
2. Connect the repo in Netlify.
3. Build command: `next build`, publish directory: `.next`.
4. Optional: add `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Netlify site settings.
5. Deploy. The first request creates the seeded database in Netlify Blobs.

## Resource optimisations

- ISR with long `revalidate` times on public pages (fewer Netlify function invocations).
- Embedded database loads only on the server; no database network round-trip beyond Netlify Blobs on Netlify.
- Aggressive `_next/static` caching (1 year).
- `compress: true` in Next.js config (less bandwidth).
