-- =========================================================
-- duqhann — yönetim paneli veritabanı (Supabase / PostgreSQL)
-- Supabase panelinde: SQL Editor → New query → bu dosyanın tamamını yapıştır → Run.
-- Tekrar çalıştırılabilir (var olan tabloları silmez).
--
-- Erişim kuralları:
--   • Sitedeki ziyaretçiler (giriş yapmamış) yalnızca yayındaki ürünleri ve salonları okuyabilir.
--   • Her şeyi yalnızca "admins" tablosundaki e-postayla giriş yapan yönetici görür ve değiştirir.
-- =========================================================

-- yöneticiler: panele girebilecek e-postalar
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- salonlar (kategoriler)
create table if not exists public.categories (
  id text primary key,                 -- elbise, kimono, ...
  name_tr text not null,
  name_en text not null,
  color text not null default '#5C2B52',
  ink text not null default '#2E2620',
  sort int not null default 0
);
alter table public.categories add column if not exists description_tr text;   -- vitrindeki kategori tabelası
alter table public.categories add column if not exists description_en text;

-- ürünler
create table if not exists public.products (
  id text primary key default (extract(epoch from now())::bigint)::text,
  no int,                              -- sitede görünen eser numarası (001, 002 …)
  title_tr text not null,
  title_en text,
  description_tr text,
  description_en text,
  category_id text references public.categories(id) on update cascade,
  price numeric(10,2) not null default 0,      -- TL
  stock int not null default 1,                -- el baskı tek parça: genellikle 1
  status text not null default 'active' check (status in ('active','sold','hidden')),
  image_url text,                      -- ana fotoğraf (Supabase Storage ya da site içi yol)
  images text[] not null default '{}', -- ek fotoğraflar
  shopier_url text,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_cat_idx on public.products (category_id, sort);

-- müşteriler
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  instagram text,
  city text,
  address text,
  note text,
  created_at timestamptz not null default now()
);

-- siparişler
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  code text unique,                    -- D-0001
  customer_id uuid references public.customers(id) on delete set null,
  channel text not null default 'instagram' check (channel in ('instagram','shopier','site','whatsapp','elden','diger')),
  status text not null default 'new' check (status in ('new','preparing','shipped','delivered','cancelled','returned')),
  ship_name text, ship_phone text, ship_city text, ship_address text,
  subtotal numeric(10,2) not null default 0,
  shipping_fee numeric(10,2) not null default 0,
  discount numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- sipariş kalemleri (ürün adı ve fiyatı sipariş anındaki hâliyle saklanır)
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  title text not null,
  price numeric(10,2) not null default 0,
  qty int not null default 1
);

-- tahsilatlar
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  amount numeric(10,2) not null,
  method text not null default 'havale' check (method in ('havale','shopier','kart','kapida','nakit','diger')),
  paid_at date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);

-- kargo
create table if not exists public.shipments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  carrier text not null,               -- Yurtiçi, Aras, MNG, PTT, Sürat, HepsiJet …
  tracking_no text,
  shipped_at date default current_date,
  delivered_at date,
  note text,
  created_at timestamptz not null default now()
);

-- sipariş kodu: D-0001, D-0002 …
create sequence if not exists public.order_code_seq;
create or replace function public.set_order_code() returns trigger language plpgsql as $$
begin
  if new.code is null then new.code := 'D-' || lpad(nextval('public.order_code_seq')::text, 4, '0'); end if;
  return new;
end $$;
drop trigger if exists orders_code on public.orders;
create trigger orders_code before insert on public.orders for each row execute function public.set_order_code();

-- updated_at
create or replace function public.touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products for each row execute function public.touch();
drop trigger if exists orders_touch on public.orders;
create trigger orders_touch before update on public.orders for each row execute function public.touch();

-- ---------- tablolara API erişimi (kim neyi görür, aşağıdaki RLS kurallarıyla sınırlanır) ----------
grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- erişim kuralları (Row Level Security) ----------
alter table public.admins      enable row level security;
alter table public.categories  enable row level security;
alter table public.products    enable row level security;
alter table public.customers   enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;
alter table public.payments    enable row level security;
alter table public.shipments   enable row level security;

do $$ declare t text; begin
  foreach t in array array['admins','categories','products','customers','orders','order_items','payments','shipments'] loop
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- ziyaretçiler: salonlar ve gizli olmayan ürünler
drop policy if exists public_read on public.categories;
create policy public_read on public.categories for select to anon, authenticated using (true);
drop policy if exists public_read on public.products;
create policy public_read on public.products for select to anon, authenticated using (status <> 'hidden');

-- ---------- fotoğraflar (Storage) ----------
insert into storage.buckets (id, name, public) values ('urunler', 'urunler', true)
  on conflict (id) do update set public = true;
drop policy if exists urunler_read on storage.objects;
create policy urunler_read on storage.objects for select to anon, authenticated using (bucket_id = 'urunler');
drop policy if exists urunler_write on storage.objects;
create policy urunler_write on storage.objects for insert to authenticated with check (bucket_id = 'urunler' and public.is_admin());
drop policy if exists urunler_update on storage.objects;
create policy urunler_update on storage.objects for update to authenticated using (bucket_id = 'urunler' and public.is_admin());
drop policy if exists urunler_delete on storage.objects;
create policy urunler_delete on storage.objects for delete to authenticated using (bucket_id = 'urunler' and public.is_admin());
