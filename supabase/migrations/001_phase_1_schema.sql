create extension if not exists "pgcrypto";

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'admin' check (role in ('owner', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  consent_to_contact boolean not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  year int not null,
  make text not null,
  model text not null,
  engine_size text,
  vin text,
  mileage int,
  runs_drives text not null check (runs_drives in ('yes', 'no', 'sort_of')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  phase1_enabled boolean not null default true,
  scope_tier text not null check (scope_tier in ('advertise', 'case_by_case', 'future', 'out_of_scope')),
  starting_price_cents int,
  pricing_note text,
  requires_alignment_ack boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.service_areas (
  id uuid primary key default gen_random_uuid(),
  city text unique not null,
  zone text not null check (zone in ('zone_1', 'zone_2', 'zone_3', 'unknown')),
  travel_fee_cents int not null default 0,
  minimum_job_total_cents int not null default 0,
  active boolean not null default true
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  service_category_id uuid references public.service_categories(id) on delete set null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'needs_info', 'quoted', 'accepted', 'declined', 'archived')),
  city text not null,
  service_address text,
  service_area_id uuid references public.service_areas(id) on delete set null,
  location_type text not null,
  permission_to_work text not null check (permission_to_work in ('yes', 'no', 'not_sure')),
  flat_safe_surface text not null check (flat_safe_surface in ('yes', 'no', 'not_sure')),
  enough_space text check (enough_space in ('yes', 'no', 'not_sure')),
  parts_already_purchased boolean not null,
  customer_parts_details text,
  symptoms text,
  warning_lights text[] not null default '{}',
  urgency text not null default 'normal' check (urgency in ('normal', 'soon', 'same_day_if_possible')),
  preferred_windows text,
  quote_acknowledged boolean not null,
  not_booking_acknowledged boolean not null,
  alignment_acknowledged boolean not null default false,
  risk_flags text[] not null default '{}',
  admin_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quote_media (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  storage_bucket text not null,
  storage_path text not null,
  file_name text not null,
  file_type text not null,
  file_size_bytes int not null,
  created_at timestamptz not null default now()
);

create table if not exists public.internal_notes (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  admin_user_id uuid references auth.users(id) on delete set null,
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.manual_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  labor_cents int,
  parts_cents int,
  travel_fee_cents int,
  shop_fee_cents int,
  disposal_fee_cents int,
  tax_cents int,
  total_cents int,
  customer_message text,
  internal_breakdown jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_status_idx on public.quote_requests(status);
create index if not exists quote_requests_created_at_idx on public.quote_requests(created_at desc);
create index if not exists quote_requests_customer_id_idx on public.quote_requests(customer_id);
create index if not exists quote_media_quote_request_id_idx on public.quote_media(quote_request_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists customers_updated_at on public.customers;
create trigger customers_updated_at before update on public.customers for each row execute function public.set_updated_at();

drop trigger if exists vehicles_updated_at on public.vehicles;
create trigger vehicles_updated_at before update on public.vehicles for each row execute function public.set_updated_at();

drop trigger if exists quote_requests_updated_at on public.quote_requests;
create trigger quote_requests_updated_at before update on public.quote_requests for each row execute function public.set_updated_at();

alter table public.admin_profiles enable row level security;
alter table public.customers enable row level security;
alter table public.vehicles enable row level security;
alter table public.service_categories enable row level security;
alter table public.service_areas enable row level security;
alter table public.quote_requests enable row level security;
alter table public.quote_media enable row level security;
alter table public.internal_notes enable row level security;
alter table public.manual_quotes enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid()
      and role in ('owner', 'admin')
  );
$$;

drop policy if exists "Admins can read own profile" on public.admin_profiles;
create policy "Admins can read own profile" on public.admin_profiles
for select
to authenticated
using (id = auth.uid());

drop policy if exists "Admins can manage profiles" on public.admin_profiles;
create policy "Admins can manage profiles" on public.admin_profiles
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage customers" on public.customers;
create policy "Admins manage customers" on public.customers for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage vehicles" on public.vehicles;
create policy "Admins manage vehicles" on public.vehicles for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage service categories" on public.service_categories;
create policy "Admins manage service categories" on public.service_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage service areas" on public.service_areas;
create policy "Admins manage service areas" on public.service_areas for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage quote requests" on public.quote_requests;
create policy "Admins manage quote requests" on public.quote_requests for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage quote media" on public.quote_media;
create policy "Admins manage quote media" on public.quote_media for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage internal notes" on public.internal_notes;
create policy "Admins manage internal notes" on public.internal_notes for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage manual quotes" on public.manual_quotes;
create policy "Admins manage manual quotes" on public.manual_quotes for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'quote-media',
  'quote-media',
  false,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins read quote media files" on storage.objects;
create policy "Admins read quote media files" on storage.objects
for select
to authenticated
using (bucket_id = 'quote-media' and public.is_admin());

drop policy if exists "Admins manage quote media files" on storage.objects;
create policy "Admins manage quote media files" on storage.objects
for all
to authenticated
using (bucket_id = 'quote-media' and public.is_admin())
with check (bucket_id = 'quote-media' and public.is_admin());

insert into public.service_areas (city, zone, travel_fee_cents, minimum_job_total_cents, active)
values
  ('Searcy', 'zone_1', 4500, 7500, true),
  ('Beebe', 'zone_1', 4500, 7500, true),
  ('Judsonia', 'zone_2', 8000, 12500, true),
  ('Bald Knob', 'zone_2', 8000, 12500, true),
  ('Kensett', 'zone_2', 8000, 12500, true),
  ('Higginson', 'zone_2', 8000, 12500, true),
  ('Cabot', 'zone_3', 14000, 20000, true),
  ('Jacksonville', 'zone_3', 14000, 20000, true),
  ('Conway', 'zone_3', 14000, 20000, true),
  ('Little Rock', 'zone_3', 14000, 20000, true),
  ('Other / Not Sure', 'unknown', 0, 0, true)
on conflict (city) do update set
  zone = excluded.zone,
  travel_fee_cents = excluded.travel_fee_cents,
  minimum_job_total_cents = excluded.minimum_job_total_cents,
  active = excluded.active;

insert into public.service_categories (slug, name, phase1_enabled, scope_tier, starting_price_cents, pricing_note, requires_alignment_ack)
values
  ('brake-service', 'Brake Service', true, 'advertise', 13000, 'Per axle labor starting point; parts not included.', false),
  ('suspension-steering', 'Suspension & Steering', true, 'advertise', null, 'Quoted after vehicle details; alignments are not included.', true),
  ('oil-maintenance', 'Oil Changes & Maintenance', true, 'advertise', 4500, 'Labor starting point; oil, filter, and specialty requirements vary.', false),
  ('batteries-bulbs-filters', 'Batteries, Bulbs & Filters', true, 'advertise', 2500, 'Access can change the final price.', false),
  ('tire-help-rotations', 'Tire Help & Rotations', true, 'advertise', 4500, 'Flat tire help is quoted with travel and wait time.', false),
  ('diagnostics-code-reading', 'Basic Diagnostics & Code Reading', true, 'case_by_case', 4500, 'Basic code scan and explanation.', false),
  ('tune-ups-misfire-basics', 'Tune-Ups & Misfire Basics', true, 'case_by_case', null, 'Quoted after review because access varies.', false),
  ('cleaning-headlight-restoration', 'Light Cleaning & Headlight Restoration', true, 'advertise', 7000, 'Headlight restoration per pair; results vary by lens condition.', false),
  ('pre-trip-used-car-checkovers', 'Pre-Trip / Used-Car Checkovers', true, 'case_by_case', 7000, 'Used-car lookover starts at $85.', false)
on conflict (slug) do update set
  name = excluded.name,
  phase1_enabled = excluded.phase1_enabled,
  scope_tier = excluded.scope_tier,
  starting_price_cents = excluded.starting_price_cents,
  pricing_note = excluded.pricing_note,
  requires_alignment_ack = excluded.requires_alignment_ack;
