-- Shiko PR — Supabase schema
-- Optimized for the Supabase free tier: few tables, tight indexes, RLS.

create extension if not exists pgcrypto;

-- ========== profiles ==========
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'author' check (role in ('admin', 'author')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ========== press_releases ==========
-- The core "blog" content. One row per press release / news post.
create table if not exists public.press_releases (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null default 'Shiko PR Desk',
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  category text not null default 'press-release'
    check (category in ('press-release', 'media-coverage', 'client-news', 'industry-insight')),
  status text not null default 'draft'
    check (status in ('draft', 'pending', 'published', 'rejected')),
  is_featured boolean not null default false,
  is_breaking boolean not null default false,
  views integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists press_releases_status_published_at_idx
  on public.press_releases (status, published_at desc);
create index if not exists press_releases_author_idx on public.press_releases (author_id);
create index if not exists press_releases_category_status_idx on public.press_releases (category, status);
create index if not exists press_releases_slug_idx on public.press_releases (slug);

-- ========== clients ==========
-- Client portfolio (logos, websites, short blurbs).
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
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
create index if not exists clients_featured_idx on public.clients (featured desc);
create index if not exists clients_slug_idx on public.clients (slug);

-- ========== media_coverage ==========
-- Third-party media coverage mentions (external links).
create table if not exists public.media_coverage (
  id uuid primary key default gen_random_uuid(),
  outlet text not null,
  title text not null,
  url text not null,
  published_at timestamptz,
  cover_image_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists media_coverage_published_at_idx on public.media_coverage (published_at desc);

-- ========== media_inquiries ==========
-- Contact form submissions (stored so nothing is lost; read-only for anon).
create table if not exists public.media_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);
create index if not exists media_inquiries_created_at_idx on public.media_inquiries (created_at desc);

-- ========== settings ==========
-- Singleton site settings (logo, tagline, contact email, social links).
create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ========== helper functions ==========
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select coalesce(
    (select role = 'admin' from public.profiles where id = auth.uid()),
    false
  );
$$;

grant execute on function public.is_admin() to anon, authenticated, service_role;

create or replace function public.increment_views(p_slug text)
returns void
language sql security definer set search_path = public
as $$
  update public.press_releases set views = views + 1
  where slug = p_slug and status = 'published';
$$;

grant execute on function public.increment_views(text) to anon, authenticated;

-- ========== triggers ==========
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.press_releases_before_write()
returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  v_name text;
begin
  select coalesce(nullif(full_name, ''), 'Shiko PR Desk')
    into v_name
    from public.profiles
   where id = new.author_id;
  new.author_name := coalesce(v_name, 'Shiko PR Desk');

  if tg_op = 'INSERT' then
    if new.status not in ('draft', 'pending')
       and not public.is_admin()
       and coalesce(auth.jwt() ->> 'role', '') <> 'service_role' then
      raise exception 'Only admins can publish directly';
    end if;
    if new.author_id <> auth.uid() and not public.is_admin() then
      raise exception 'Cannot create press releases for another author';
    end if;
  end if;

  if tg_op = 'UPDATE'
     and new.author_id = auth.uid()
     and not public.is_admin() then
    if new.status is distinct from old.status
       or new.is_featured is distinct from old.is_featured
       or new.is_breaking is distinct from old.is_breaking
       or new.author_id is distinct from old.author_id
       or new.published_at is distinct from old.published_at then
      raise exception 'Authors cannot change publication state';
    end if;
  end if;

  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists press_releases_before_write on public.press_releases;
create trigger press_releases_before_write
  before insert or update on public.press_releases
  for each row execute function public.press_releases_before_write();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists press_releases_touch_updated_at on public.press_releases;
create trigger press_releases_touch_updated_at
  before update on public.press_releases
  for each row execute function public.touch_updated_at();

drop trigger if exists clients_touch_updated_at on public.clients;
create trigger clients_touch_updated_at
  before update on public.clients
  for each row execute function public.touch_updated_at();

-- ========== row level security ==========
alter table public.profiles enable row level security;
alter table public.press_releases enable row level security;
alter table public.clients enable row level security;
alter table public.media_coverage enable row level security;
alter table public.media_inquiries enable row level security;
alter table public.settings enable row level security;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

-- press_releases: public reads published; authors read own; admins read all.
drop policy if exists press_releases_select on public.press_releases;
create policy press_releases_select on public.press_releases
  for select to anon, authenticated
  using (status = 'published' or author_id = auth.uid() or public.is_admin());

drop policy if exists press_releases_insert_author on public.press_releases;
create policy press_releases_insert_author on public.press_releases
  for insert to authenticated
  with check (author_id = auth.uid() and status in ('draft', 'pending'));

drop policy if exists press_releases_insert_admin on public.press_releases;
create policy press_releases_insert_admin on public.press_releases
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists press_releases_update on public.press_releases;
create policy press_releases_update on public.press_releases
  for update to authenticated
  using (author_id = auth.uid() or public.is_admin())
  with check (author_id = auth.uid() or public.is_admin());

drop policy if exists press_releases_delete on public.press_releases;
create policy press_releases_delete on public.press_releases
  for delete to authenticated
  using (author_id = auth.uid() or public.is_admin());

-- clients: public read all; write via service_role only.
drop policy if exists clients_select on public.clients;
create policy clients_select on public.clients
  for select to anon, authenticated
  using (true);

-- media_coverage: public read all; write via service_role only.
drop policy if exists media_coverage_select on public.media_coverage;
create policy media_coverage_select on public.media_coverage
  for select to anon, authenticated
  using (true);

-- media_inquiries: public can insert (contact form); authenticated can read all.
drop policy if exists media_inquiries_insert on public.media_inquiries;
create policy media_inquiries_insert on public.media_inquiries
  for insert to anon, authenticated
  with check (true);

drop policy if exists media_inquiries_select on public.media_inquiries;
create policy media_inquiries_select on public.media_inquiries
  for select to authenticated
  using (true);

-- settings: public read all; write via service_role only.
drop policy if exists settings_select on public.settings;
create policy settings_select on public.settings
  for select to anon, authenticated
  using (true);

-- ========== data API grants ==========
grant usage on schema public to anon, authenticated, service_role;
grant select on public.profiles to authenticated, service_role;
grant insert, update, delete on public.profiles to service_role;
grant select on public.press_releases to anon, authenticated, service_role;
grant insert, update, delete on public.press_releases to authenticated, service_role;
grant select on public.clients to anon, authenticated, service_role;
grant insert, update, delete on public.clients to service_role;
grant select on public.media_coverage to anon, authenticated, service_role;
grant insert, update, delete on public.media_coverage to service_role;
grant select on public.media_inquiries to authenticated, service_role;
grant insert on public.media_inquiries to anon, authenticated;
grant select on public.settings to anon, authenticated, service_role;
grant insert, update, delete on public.settings to service_role;

-- ========== seed: default settings ==========
insert into public.settings (key, value) values
  ('site', jsonb_build_object(
    'name', 'Shiko PR',
    'tagline', 'Public relations that gets you heard.',
    'description', 'Strategic PR for Kenyan brands. Press releases, media coverage, and client storytelling.',
    'email', 'hello@shikopr.com',
    'phone', '+254 700 000 000',
    'address', 'Nairobi, Kenya'
  )),
  ('social', jsonb_build_object(
    'twitter', 'https://x.com/shikopr',
    'instagram', 'https://instagram.com/shikopr',
    'linkedin', 'https://linkedin.com/company/shikopr',
    'facebook', 'https://facebook.com/shikopr'
  ))
on conflict (key) do nothing;

-- ========== seed: sample press release (passport appointment, from newsflash.co.ke) ==========
insert into public.press_releases (
  author_name, title, slug, excerpt, content, category, status, is_featured, published_at
) values
  (
    'Shiko PR Desk',
    'How to Book a Passport Appointment in Kenya — Step-by-Step Guide',
    'how-to-book-a-passport-appointment-in-kenya',
    'Everything you need to know about booking a Kenyan passport appointment online: eCitizen registration, fees, required documents, and what to expect at the immigration office.',
    'Applying for a Kenyan passport has moved online. The days of queuing for hours at Nyayo House are largely behind us — now, you book your appointment through eCitizen and attend a biometrics capture session at your chosen immigration office.

Here is the step-by-step process.

## 1. Register on eCitizen
Visit ecitizen.go.ke and create an account using your Kenyan ID number and a valid email address. Verify your email before logging in.

## 2. Select the passport service
Once logged in, choose "Department of Immigration Services" and then "Passport Application." Select whether you are applying for a new passport, a renewal, or a replacement.

## 3. Fill in the application form
You will need:
- Your Kenyan national ID (or birth certificate for minors)
- Your parents'' ID numbers and details
- Your place of birth and current residential address
- A recent passport-size photograph (digital upload)

## 4. Pay the fees
Passport fees depend on the type of application (A series, B series, etc.) and processing speed. Payment is made via eCitizen using M-Pesa, Airtel Money, or card. Keep the receipt — you will need it at your appointment.

## 5. Book your appointment
Choose an immigration office (e.g., Nyayo House, Mombasa, Kisumu, Eldoret) and pick an available date and time slot. Slots fill quickly, so book as soon as your payment is confirmed.

## 6. Attend your appointment
Bring:
- Printed eCitizen appointment confirmation
- Original ID and photocopy
- Payment receipt
- Original birth certificate (for first-time applicants / minors)
- Old passport (for renewals)

Biometrics (fingerprints, photo, signature) are captured at the office.

## Processing time
Standard processing typically takes about 10 working days, though express options exist at additional cost.

## Tips
- Apply well before any planned travel.
- Double-check all names match your ID exactly — mismatches cause delays.
- Keep both digital and physical copies of every receipt.

This guide is based on the public eCitizen application process as reported by Newsflash Kenya.',
    'press-release',
    'published',
    true,
    now() - interval '2 days'
  );

-- ========== seed: sample clients ==========
insert into public.clients (name, slug, logo_url, website_url, description, category, featured) values
  ('TechNova Kenya', 'technova-kenya', null, 'https://technova.co.ke', 'Fintech startup building payment infrastructure for East African merchants.', 'fintech', true),
  ('GreenVille Farms', 'greenville-farms', null, 'https://greenville.co.ke', 'Organic horticulture exporter based in Naivasha, supplying EU markets.', 'agriculture', true),
  ('Nairobi Legal Partners', 'nairobi-legal-partners', null, 'https://nairobilaw.co.ke', 'Corporate and commercial law firm serving multinational clients in Kenya.', 'legal', false),
  ('SkyLink Logistics', 'skylink-logistics', null, 'https://skylink.co.ke', 'Freight and warehousing company operating across the Northern Corridor.', 'logistics', false)
on conflict (slug) do nothing;

-- ========== seed: sample media coverage ==========
insert into public.media_coverage (outlet, title, url, published_at, featured) values
  ('Business Daily', 'Kenyan fintech firms tap diaspora capital', 'https://businessdailyafrica.com/', now() - interval '5 days', true),
  ('The Standard', 'Agritech export push gathers pace in Naivasha', 'https://standardmedia.co.ke/', now() - interval '12 days', false),
  ('Nation Africa', 'Legal tech adoption rises among Nairobi firms', 'https://nation.africa/', now() - interval '20 days', false)
on conflict do nothing;
