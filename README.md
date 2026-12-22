# Double A Public Relations

Professional public relations website. Blogs, media coverage and client portfolios.

## Stack

- **Next.js 16** (App Router) — frontend + server actions
- **Supabase** — hosted Postgres database + Data API
- **Netlify** — hosting

## Database

The database schema lives in [`supabase/schema.sql`](supabase/schema.sql).

1. Create a Supabase project.
2. Open the Supabase **SQL Editor** and run the contents of `supabase/schema.sql`.
3. Add the Supabase URL and keys to `.env.local` for local development (see `.env.example`).
4. Seed the first admin user and site settings. The production project is already seeded with the default admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

The app reads and writes Supabase from server components, server actions and route handlers using `SUPABASE_SERVICE_ROLE_KEY`. Row Level Security is enabled on every table and no public policies are defined, so the anon key cannot access the tables directly.

## Accounts

There is no public sign-up. The admin creates every account from **Admin → Users**.

- Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Netlify site settings. The default account is `admin@doubleapr.com` / `ChangeMe!2026`; change it before going live.
- Admins can add users, set passwords and delete users. Authors can write blogs and submit them for review.

## Local development

```bash
npm install
cp .env.example .env.local
# Fill in NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (and the anon key)
npm run dev
```

## Deploy on Netlify

1. Push this repo to GitHub/GitLab.
2. Connect the repo in Netlify.
3. Build command: `next build`, publish directory: `.next`.
4. Add these environment variables in Netlify site settings (scope: All deploy contexts):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` (optional; defaults are the seeded admin account)
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://doubleapr.netlify.app`)
5. Trigger a deploy after adding the variables.

## Resource optimisations

- ISR with long `revalidate` times on public pages (fewer Netlify function invocations).
- Supabase is only queried from server-side code.
- Aggressive `_next/static` caching (1 year).
- `compress: true` in Next.js config (less bandwidth).
