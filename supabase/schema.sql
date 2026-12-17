create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  region text not null default '',
  description text not null default '',
  price_usd numeric(12,2) not null default 0,
  image_url text not null default '',
  rating numeric(2,1) not null default 5,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create sequence if not exists public.booking_reference_seq start with 1053 increment by 1 no cycle;
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  full_name text not null,
  email text not null,
  phone text not null default '',
  destination text not null,
  travel_date date not null,
  guests integer not null default 1 check (guests > 0),
  package_name text,
  days integer,
  activities jsonb not null default '[]'::jsonb,
  total_usd numeric(12,2) not null default 0,
  language text not null default 'sw',
  status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')),
  payment_status text not null default 'unpaid',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pricing_config (
  id integer primary key default 1 check (id = 1),
  currency_rates jsonb not null,
  destination_prices jsonb not null,
  hotel_rates jsonb not null default '{}'::jsonb,
  addon_rates jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  language text not null default 'sw',
  created_at timestamptz not null default now()
);
create or replace function public.normalize_subscriber_email() returns trigger language plpgsql as $$
begin
  new.email := lower(trim(new.email));
  return new;
end $$;
drop trigger if exists subscribers_normalize_email on public.subscribers;
create trigger subscribers_normalize_email before insert or update of email on public.subscribers
for each row execute function public.normalize_subscriber_email();

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  subject text,
  message text not null,
  language text not null default 'sw',
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  whatsapp text not null default '+255 618 180 128',
  email text not null default 'info@zanzibartravel.co.tz',
  contact_phone text not null default '+255 618 180 128',
  instagram_url text,
  facebook_url text,
  maintenance_mode boolean not null default false,
  announcement text,
  updated_at timestamptz not null default now()
);

insert into public.destinations (slug,name,region,description,price_usd,rating,is_active,sort_order) values
('nungwi','Nungwi Beach','North Zanzibar','White sands, turquoise water and unforgettable sunsets.',120,4.9,true,1),
('kendwa','Kendwa Beach','North Zanzibar','A peaceful beach known for calm water and full-moon energy.',110,4.8,true,2),
('paje','Paje Lagoon','East Zanzibar','World-class kitesurfing and a laid-back island atmosphere.',95,4.8,true,3),
('stonetown','Stone Town','Zanzibar City','Historic streets, spice markets and UNESCO heritage.',75,4.7,true,4),
('jozani','Jozani Forest','Central Zanzibar','Meet red colobus monkeys in Zanzibar’s ancient forest.',55,4.8,true,5),
('prison','Prison Island','Stone Town','Swim, snorkel and meet the giant Aldabra tortoises.',65,4.7,true,6)
on conflict (slug) do update set name=excluded.name, region=excluded.region, description=excluded.description, price_usd=excluded.price_usd, rating=excluded.rating;

insert into public.pricing_config (id,currency_rates,destination_prices,hotel_rates,addon_rates)
values (1,
'{"USD":1,"TZS":2650,"EUR":0.92,"GBP":0.79}'::jsonb,
'{"nungwi":120,"kendwa":110,"paje":95,"stonetown":75,"jozani":55,"prison":65}'::jsonb,
'{"bungalow":85,"riad":155,"villa":320}'::jsonb,
'{"safariBlue":65,"mnemba":55,"spiceCooking":40,"jozaniWalk":35,"sunsetTaarab":45}'::jsonb)
on conflict (id) do nothing;

insert into public.site_settings (id,whatsapp,email,contact_phone)
values (1,'+255 618 180 128','info@zanzibartravel.co.tz','+255 618 180 128')
on conflict (id) do update set whatsapp=excluded.whatsapp;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid())
$$;

create or replace function public.create_public_booking(
  p_full_name text, p_email text, p_phone text default '', p_destination text default '',
  p_travel_date date default null, p_guests integer default 1, p_package_name text default null,
  p_days integer default null, p_activities jsonb default '[]'::jsonb,
  p_total_usd numeric default 0, p_language text default 'sw'
) returns text language plpgsql security definer set search_path = public as $$
declare v_reference text;
begin
  if p_full_name is null or btrim(p_full_name) = '' or p_email is null or btrim(p_email) = '' or p_travel_date is null then
    raise exception 'full_name, email and travel_date are required';
  end if;
  v_reference := 'ZNZ-' || lpad(nextval('public.booking_reference_seq')::text, 4, '0');
  insert into public.bookings(reference,full_name,email,phone,destination,travel_date,guests,package_name,days,activities,total_usd,language,status,payment_status)
  values(v_reference,btrim(p_full_name),lower(trim(p_email)),coalesce(p_phone,''),p_destination,p_travel_date,greatest(p_guests,1),p_package_name,p_days,coalesce(p_activities,'[]'::jsonb),greatest(p_total_usd,0),p_language,'pending','unpaid');
  return v_reference;
end $$;

revoke all on function public.create_public_booking(text,text,text,text,date,integer,text,integer,jsonb,numeric,text) from public, anon;
grant execute on function public.create_public_booking(text,text,text,text,date,integer,text,integer,jsonb,numeric,text) to anon, authenticated;

alter table public.admin_users enable row level security;
alter table public.destinations enable row level security;
alter table public.bookings enable row level security;
alter table public.pricing_config enable row level security;
alter table public.subscribers enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_settings enable row level security;

create policy "public read active destinations" on public.destinations for select to anon,authenticated using (is_active);
create policy "public read pricing" on public.pricing_config for select to anon,authenticated using (true);
create policy "public read settings" on public.site_settings for select to anon,authenticated using (true);
create policy "public insert subscribers" on public.subscribers for insert to anon,authenticated with check (true);
create policy "public insert inquiries" on public.inquiries for insert to anon,authenticated with check (true);

create policy "admin read all destinations" on public.destinations for select to authenticated using (public.is_admin());
create policy "admin manage destinations" on public.destinations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage bookings" on public.bookings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage pricing" on public.pricing_config for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage subscribers" on public.subscribers for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage inquiries" on public.inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manage settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read admin_users" on public.admin_users for select to authenticated using (user_id = auth.uid());
