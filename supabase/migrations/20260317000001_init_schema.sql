-- Aradhana: initial schema, RLS, storage, and seed data
-- Timezone context: Asia/Colombo | Currency: LKR

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  locale text not null default 'en' check (locale in ('en', 'si', 'ta')),
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Templates & pricing
-- ---------------------------------------------------------------------------
create table public.invitation_templates (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  category text not null,
  colour_tags text[] not null default '{}',
  preview_image_url text,
  thumbnail_url text,
  is_active boolean not null default true,
  is_premium boolean not null default false,
  sort_order int not null default 0,
  default_settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger invitation_templates_updated_at
before update on public.invitation_templates
for each row execute function public.set_updated_at();

create table public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  price_lkr numeric(12, 2) not null check (price_lkr >= 0),
  features jsonb not null default '[]'::jsonb,
  max_photos int not null default 5,
  max_events int not null default 3,
  rsvp_enabled boolean not null default true,
  custom_slug boolean not null default false,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger pricing_plans_updated_at
before update on public.pricing_plans
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Weddings
-- ---------------------------------------------------------------------------
create table public.weddings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  template_id uuid references public.invitation_templates (id) on delete set null,
  plan_id uuid references public.pricing_plans (id) on delete set null,
  slug text not null unique,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'unpublished', 'archived')),
  wizard_step int not null default 1 check (wizard_step between 1 and 8),
  partner_one_name text,
  partner_two_name text,
  partner_one_parents text,
  partner_two_parents text,
  cover_photo_url text,
  wedding_date date,
  ceremony_time time,
  reception_time time,
  venue_name text,
  venue_address text,
  maps_url text,
  invitation_message text,
  message_locale text not null default 'en' check (message_locale in ('en', 'si', 'ta')),
  design_settings jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index weddings_owner_id_idx on public.weddings (owner_id);
create index weddings_status_idx on public.weddings (status);
create index weddings_wedding_date_idx on public.weddings (wedding_date);

create trigger weddings_updated_at
before update on public.weddings
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auth helpers (must come after profiles / weddings — SQL functions validate
-- relations at CREATE time)
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

create or replace function public.is_wedding_owner(wedding uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.weddings w
    where w.id = wedding and w.owner_id = auth.uid()
  );
$$;

create or replace function public.is_wedding_published(wedding uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.weddings w
    where w.id = wedding and w.status = 'published'
  );
$$;

create table public.wedding_events (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  event_type text not null
    check (event_type in ('poruwa', 'homecoming', 'reception', 'church', 'custom')),
  title text not null,
  event_date date,
  event_time time,
  venue_name text,
  venue_address text,
  maps_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index wedding_events_wedding_id_idx on public.wedding_events (wedding_id);

create trigger wedding_events_updated_at
before update on public.wedding_events
for each row execute function public.set_updated_at();

create table public.wedding_photos (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  storage_path text not null,
  public_url text not null,
  caption text,
  is_cover boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create index wedding_photos_wedding_id_idx on public.wedding_photos (wedding_id);

create table public.invitation_settings (
  wedding_id uuid primary key references public.weddings (id) on delete cascade,
  rsvp_enabled boolean not null default true,
  rsvp_guest_count boolean not null default true,
  rsvp_phone boolean not null default false,
  rsvp_message boolean not null default true,
  show_countdown boolean not null default true,
  show_gallery boolean not null default true,
  show_map boolean not null default true,
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger invitation_settings_updated_at
before update on public.invitation_settings
for each row execute function public.set_updated_at();

create or replace function public.create_invitation_settings()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.invitation_settings (wedding_id) values (new.id);
  return new;
end;
$$;

create trigger on_wedding_created_settings
after insert on public.weddings
for each row execute function public.create_invitation_settings();

-- ---------------------------------------------------------------------------
-- RSVP & payments
-- ---------------------------------------------------------------------------
create table public.rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  guest_name text not null,
  status text not null check (status in ('accepted', 'declined')),
  guest_count int not null default 1 check (guest_count between 1 and 20),
  phone text,
  message text,
  created_at timestamptz not null default timezone('utc', now())
);

create index rsvp_responses_wedding_id_idx on public.rsvp_responses (wedding_id);
create index rsvp_responses_status_idx on public.rsvp_responses (status);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  wedding_id uuid not null references public.weddings (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  plan_id uuid not null references public.pricing_plans (id),
  amount_lkr numeric(12, 2) not null check (amount_lkr >= 0),
  currency text not null default 'LKR',
  status text not null default 'pending'
    check (status in ('pending', 'success', 'failed', 'refunded')),
  provider text not null default 'dev' check (provider in ('payhere', 'dev')),
  provider_payment_id text,
  idempotency_key text not null unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (provider_payment_id)
);

create index payments_owner_id_idx on public.payments (owner_id);
create index payments_wedding_id_idx on public.payments (wedding_id);

create trigger payments_updated_at
before update on public.payments
for each row execute function public.set_updated_at();

create table public.platform_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger platform_settings_updated_at
before update on public.platform_settings
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.invitation_templates enable row level security;
alter table public.pricing_plans enable row level security;
alter table public.weddings enable row level security;
alter table public.wedding_events enable row level security;
alter table public.wedding_photos enable row level security;
alter table public.invitation_settings enable row level security;
alter table public.rsvp_responses enable row level security;
alter table public.payments enable row level security;
alter table public.platform_settings enable row level security;

-- Profiles
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

create policy "profiles_update_own_or_admin"
  on public.profiles for update
  using (id = auth.uid() or public.is_admin());

-- Templates (public read of active)
create policy "templates_select_active_or_admin"
  on public.invitation_templates for select
  using (is_active = true or public.is_admin());

create policy "templates_admin_write"
  on public.invitation_templates for all
  using (public.is_admin())
  with check (public.is_admin());

-- Pricing
create policy "plans_select_active_or_admin"
  on public.pricing_plans for select
  using (is_active = true or public.is_admin());

create policy "plans_admin_write"
  on public.pricing_plans for all
  using (public.is_admin())
  with check (public.is_admin());

-- Weddings
create policy "weddings_select_owner_published_admin"
  on public.weddings for select
  using (
    owner_id = auth.uid()
    or status = 'published'
    or public.is_admin()
  );

create policy "weddings_insert_own"
  on public.weddings for insert
  with check (owner_id = auth.uid());

create policy "weddings_update_own_or_admin"
  on public.weddings for update
  using (owner_id = auth.uid() or public.is_admin());

create policy "weddings_delete_own_or_admin"
  on public.weddings for delete
  using (owner_id = auth.uid() or public.is_admin());

-- Wedding events
create policy "events_select"
  on public.wedding_events for select
  using (
    public.is_wedding_owner(wedding_id)
    or public.is_wedding_published(wedding_id)
    or public.is_admin()
  );

create policy "events_insert_owner"
  on public.wedding_events for insert
  with check (public.is_wedding_owner(wedding_id));

create policy "events_update_owner"
  on public.wedding_events for update
  using (public.is_wedding_owner(wedding_id));

create policy "events_delete_owner"
  on public.wedding_events for delete
  using (public.is_wedding_owner(wedding_id));

-- Photos
create policy "photos_select"
  on public.wedding_photos for select
  using (
    public.is_wedding_owner(wedding_id)
    or public.is_wedding_published(wedding_id)
    or public.is_admin()
  );

create policy "photos_insert_owner"
  on public.wedding_photos for insert
  with check (public.is_wedding_owner(wedding_id));

create policy "photos_update_owner"
  on public.wedding_photos for update
  using (public.is_wedding_owner(wedding_id));

create policy "photos_delete_owner"
  on public.wedding_photos for delete
  using (public.is_wedding_owner(wedding_id));

-- Invitation settings
create policy "settings_select"
  on public.invitation_settings for select
  using (
    public.is_wedding_owner(wedding_id)
    or public.is_wedding_published(wedding_id)
    or public.is_admin()
  );

create policy "settings_update_owner"
  on public.invitation_settings for update
  using (public.is_wedding_owner(wedding_id) or public.is_admin());

-- RSVP: owners see all; public can insert for published weddings
create policy "rsvp_select_owner_admin"
  on public.rsvp_responses for select
  using (public.is_wedding_owner(wedding_id) or public.is_admin());

create policy "rsvp_insert_published"
  on public.rsvp_responses for insert
  with check (public.is_wedding_published(wedding_id));

create policy "rsvp_delete_owner"
  on public.rsvp_responses for delete
  using (public.is_wedding_owner(wedding_id) or public.is_admin());

-- Payments
create policy "payments_select_own_admin"
  on public.payments for select
  using (owner_id = auth.uid() or public.is_admin());

create policy "payments_insert_own_pending"
  on public.payments for insert
  with check (owner_id = auth.uid() and status = 'pending');

-- Platform settings: public can read; admin writes
create policy "platform_settings_select"
  on public.platform_settings for select
  using (true);

create policy "platform_settings_admin_write"
  on public.platform_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage buckets
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('wedding-photos', 'wedding-photos', false),
  ('template-previews', 'template-previews', true)
on conflict (id) do nothing;

create policy "template_previews_public_read"
  on storage.objects for select
  using (bucket_id = 'template-previews');

create policy "wedding_photos_owner_read"
  on storage.objects for select
  using (
    bucket_id = 'wedding-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "wedding_photos_owner_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'wedding-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "wedding_photos_owner_update"
  on storage.objects for update
  using (
    bucket_id = 'wedding-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "wedding_photos_owner_delete"
  on storage.objects for delete
  using (
    bucket_id = 'wedding-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
