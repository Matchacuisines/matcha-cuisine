
-- Matcha Cuisine initial database schema
-- Baseline for a fresh database only.
-- Do not run this against the existing database.

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  discord_user_id text unique,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.seasonal_collections (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.foods (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete restrict,
  name text not null,
  description text,
  image_url text,
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.seasonal_collection_foods (
  collection_id uuid not null references public.seasonal_collections(id) on delete cascade,
  food_id uuid not null references public.foods(id) on delete cascade,
  primary key (collection_id, food_id)
);

create table public.seasonal_schedules (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.seasonal_collections(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  check (ends_at > starts_at),
  created_at timestamptz not null default now()
);

create table public.prices (
  id uuid primary key default gen_random_uuid(),
  food_id uuid not null references public.foods(id) on delete restrict,
  in_season_price numeric(12,2) not null check (in_season_price >= 0),
  off_season_price numeric(12,2) not null check (off_season_price >= 0),
  currency text not null default 'BBC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (food_id, currency)
);

create table public.favourites (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  food_id uuid not null references public.foods(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (profile_id, food_id)
);

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  food_id uuid not null references public.foods(id) on delete restrict,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (cart_id, food_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  status text not null default 'pending',
  subtotal numeric(12,2) not null default 0 check (subtotal >= 0),
  discount_amount numeric(12,2) not null default 0 check (discount_amount >= 0),
  total numeric(12,2) not null default 0 check (total >= 0),
  discount_type text,
  discount_percent numeric(5,2),
  membership_role_snapshot text,
  discord_user_id_snapshot text,
  cancellation_reason text,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  food_id uuid references public.foods(id) on delete set null,
  food_name_snapshot text not null,
  quantity integer not null check (quantity > 0),
  unit_price_snapshot numeric(12,2) not null check (unit_price_snapshot >= 0),
  line_total_snapshot numeric(12,2) not null check (line_total_snapshot >= 0),
  price_season_snapshot text,
  created_at timestamptz not null default now()
);

create table public.ticket_links (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  discord_ticket_channel_id text not null unique,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_discord_user_id text,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.membership_entitlements (
  id uuid primary key default gen_random_uuid(),
  entitlement_key text not null unique,
  display_name text not null,
  discount_percent numeric(5,2) not null default 0
    check (discount_percent between 0 and 100),
  eligible_scope text not null default 'nonseasonal_only',
  discounts_stackable boolean not null default false,
  priority_orders boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ticket_allowances (
  id uuid primary key default gen_random_uuid(),
  rule_key text not null unique,
  rule_description text not null,
  rule_settings jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.website_settings (
  setting_key text primary key,
  setting_value jsonb not null,
  description text,
  updated_at timestamptz not null default now()
);

create table public.maintenance_status (
  id integer primary key default 1 check (id = 1),
  is_enabled boolean not null default false,
  message text,
  updated_at timestamptz not null default now()
);

create table public.app_configuration (
  config_key text primary key,
  config_value jsonb not null,
  description text,
  updated_at timestamptz not null default now()
);

-- Indexes
create index idx_foods_category on public.foods(category_id);
create index idx_seasonal_schedules_collection on public.seasonal_schedules(collection_id);
create index idx_carts_profile on public.carts(profile_id);
create index idx_cart_items_cart on public.cart_items(cart_id);
create index idx_orders_profile on public.orders(profile_id);
create index idx_orders_status on public.orders(status);
create index idx_order_items_order on public.order_items(order_id);
create index idx_audit_logs_created_at on public.audit_logs(created_at desc);

-- Row Level Security: enabled, with no policies in this baseline.
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.foods enable row level security;
alter table public.seasonal_collections enable row level security;
alter table public.seasonal_collection_foods enable row level security;
alter table public.seasonal_schedules enable row level security;
alter table public.prices enable row level security;
alter table public.favourites enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.ticket_links enable row level security;
alter table public.audit_logs enable row level security;
alter table public.membership_entitlements enable row level security;
alter table public.ticket_allowances enable row level security;
alter table public.website_settings enable row level security;
alter table public.maintenance_status enable row level security;
alter table public.app_configuration enable row level security;

-- Initial membership settings
insert into public.membership_entitlements
  (entitlement_key, display_name, discount_percent, eligible_scope,
   discounts_stackable, priority_orders)
values
  ('emerald_elite', 'Emerald Elite', 0, 'nonseasonal_only', false, false),
  ('treasured_jade', 'Treasured Jade', 5, 'nonseasonal_only', false, false),
  ('jade_diva', 'Jade Diva', 10, 'nonseasonal_only', false, false),
  ('booster', 'Booster', 15, 'nonseasonal_only', false, true);

-- Initial website settings
insert into public.website_settings (setting_key, setting_value, description)
values
  ('site_name', '"Matcha Cuisine"'::jsonb, 'Website name'),
  ('order_submission_enabled', 'false'::jsonb, 'Keep orders disabled until implementation and testing');

insert into public.maintenance_status (id, is_enabled, message)
values (1, false, null);

insert into public.app_configuration (config_key, config_value, description)
values
  ('environment', '"development"'::jsonb, 'Application environment'),
  ('discount_policy', '{"stacking_allowed":false,"seasonal_items_eligible":false}'::jsonb,
   'Membership discounts do not stack and do not apply to seasonal items');

insert into public.ticket_allowances
  (rule_key, rule_description, rule_settings)
values
  ('ticket_creation', 'Use the existing Ticket Tool workflow', '{}'::jsonb),
  ('ticket_claiming', 'Claimed and unclaimed ticket categories',
   '{"unclaimed_category_id":"1565862399255388371","claimed_category_id":"1565862457002430588"}'::jsonb),
  ('ticket_closing', 'Ticket can be closed by its claimer or Management', '{}'::jsonb),
  ('ticket_transcripts', 'Save the transcript before deleting a closed ticket', '{}'::jsonb),
  ('ticket_member_access', 'Adding people to tickets follows existing Ticket Tool permissions', '{}'::jsonb);
