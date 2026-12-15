# Shiko PR

Professional public relations website for Kenyan brands.

## Stack

- **Next.js 16** (App Router) — frontend + server actions
- **Supabase** — auth, database, row-level security
- **Netlify** — hosting, edge functions, CDN

## Local development

```bash
cp .env.example .env.local
# fill in your Supabase credentials
npm install
npm run dev
```

## Database

Apply the migration to your Supabase project:

```sql
-- supabase/migrations/00001_init.sql
```

## Deploy on Netlify

1. Push this repo to GitHub/GitLab.
2. Connect the repo in Netlify.
3. Build command: `next build`
4. Publish directory: `.next`
5. Add environment variables from `.env.example` in Netlify site settings.

## Resource optimisations

- ISR with long `revalidate` times on public pages (fewer Netlify function invocations).
- Cookie-less public Supabase client keeps pages ISR-cacheable.
- Select-only-needed Supabase queries (smaller payloads, less egress).
- Aggressive `_next/static` caching (1 year).
- `compress: true` in Next.js config (less bandwidth).
- Single Supabase project (one free-tier instance).
