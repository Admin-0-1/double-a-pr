-- Double A PR — Supabase/Postgres schema.
-- Run this in the Supabase SQL Editor before starting the app.

create table if not exists public.users (
  id text primary key,
  email text not null unique,
  full_name text not null default '',
  password_hash text not null,
  role text not null default 'author' check (role in ('admin', 'author')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sessions (
  token_hash text primary key,
  user_id text not null references public.users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_user_idx on public.sessions(user_id);

create table if not exists public.blogs (
  id text primary key,
  author_id text not null references public.users(id) on delete cascade,
  author_name text not null default 'Double A PR Desk',
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  category text not null default 'blog'
    check (category in ('blog', 'media-coverage', 'client-news', 'industry-insight')),
  status text not null default 'draft'
    check (status in ('draft', 'pending', 'published', 'rejected')),
  is_featured boolean not null default false,
  is_breaking boolean not null default false,
  views bigint not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists blogs_status_published_at_idx on public.blogs(status, published_at desc);
create index if not exists blogs_category_idx on public.blogs(category, status);
create index if not exists blogs_author_idx on public.blogs(author_id);
create index if not exists blogs_slug_idx on public.blogs(slug);

create table if not exists public.clients (
  id text primary key,
  name text not null,
  slug text not null unique,
  logo_url text,
  website_url text,
  description text,
  category text,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.media_coverage (
  id text primary key,
  outlet text not null,
  title text not null,
  url text not null,
  published_at timestamptz,
  cover_image_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.media_inquiries (
  id text primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);
create index if not exists media_inquiries_created_at_idx on public.media_inquiries(created_at);

create table if not exists public.settings (
  key text primary key,
  value text not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  quote text not null,
  author_name text not null,
  author_title text not null default '',
  company text not null default '',
  avatar_url text,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists testimonials_published_sort_idx
  on public.testimonials(published, sort_order asc, created_at desc);

-- Public bucket for avatar images uploaded from Admin → Testimonials.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'testimonial-avatars',
  'testimonial-avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- The app talks to Supabase only from trusted server code using the service role
-- key, so enable RLS on every table and keep anon/authenticated locked out.
alter table public.users enable row level security;
alter table public.sessions enable row level security;
alter table public.blogs enable row level security;
alter table public.clients enable row level security;
alter table public.media_coverage enable row level security;
alter table public.media_inquiries enable row level security;
alter table public.settings enable row level security;
alter table public.testimonials enable row level security;

revoke all on public.users, public.sessions, public.blogs, public.clients,
  public.media_coverage, public.media_inquiries, public.settings, public.testimonials
  from anon, authenticated;

grant usage on schema public to service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

-- Atomic view counter used by /api/views.
create or replace function public.increment_blog_views(p_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.blogs
  set views = views + 1
  where slug = p_slug
    and status = 'published';
$$;

revoke all on function public.increment_blog_views(text) from public, anon, authenticated;
grant execute on function public.increment_blog_views(text) to service_role;
