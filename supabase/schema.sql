-- Run this in Supabase > SQL Editor

create extension if not exists "pgcrypto";

create table if not exists public.products (
  id                 uuid primary key default gen_random_uuid(),
  slug               text unique not null,           -- used in the URL: /en/products/<slug>
  title_ar           text not null,
  title_en           text not null,
  description_ar     text,
  description_en     text,
  price_cents        integer not null check (price_cents >= 0),  -- 1999 = $19.99
  currency           text not null default 'USD',
  image_url          text,
  gumroad_url        text not null,                  -- full product link on Gumroad
  gumroad_permalink  text unique,                    -- the last part of that link, used to match sales
  is_active          boolean not null default true,
  created_at         timestamptz not null default now()
);

create table if not exists public.orders (
  id               uuid primary key default gen_random_uuid(),
  gumroad_sale_id  text unique not null,
  product_id       uuid references public.products(id) on delete set null,
  product_name     text,
  buyer_email      text,
  price_cents      integer not null default 0,
  currency         text not null default 'usd',
  status           text not null default 'paid' check (status in ('paid','refunded')),
  raw              jsonb,
  created_at       timestamptz not null default now()
);

-- Row Level Security
alter table public.products enable row level security;
alter table public.orders   enable row level security;

-- Anyone can read active products. Nobody (except the service role) can write.
drop policy if exists "public read active products" on public.products;
create policy "public read active products"
  on public.products for select
  using (is_active = true);

-- No policies on orders: only the service role key (the webhook) can touch it.

-- Sample product (delete or edit)
insert into public.products
  (slug, title_ar, title_en, description_ar, description_en, price_cents, currency, image_url, gumroad_url, gumroad_permalink)
values
  ('starter-kit',
   'حزمة البداية للمصممين',
   'Designer Starter Kit',
   'مجموعة قوالب جاهزة للتعديل تختصر عليك ساعات من العمل.',
   'A set of editable templates that saves you hours of work.',
   1900, 'USD',
   'https://images.unsplash.com/photo-1561070791-2526d30994b8?w=1200',
   'https://YOUR-USERNAME.gumroad.com/l/starter-kit',
   'starter-kit')
on conflict (slug) do nothing;
