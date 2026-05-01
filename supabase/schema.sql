-- KH Peluquería Canina — schema
-- Ejecutar en Supabase SQL editor

create extension if not exists "pgcrypto";

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service_id text not null,
  service_name text not null,
  duration_min int not null,
  price_from numeric(10,2) not null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  dog_name text,
  dog_breed text,
  notes text,
  status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists bookings_start_idx on public.bookings(start_at);
create index if not exists bookings_status_idx on public.bookings(status);

-- RLS: bloqueado para anon. La API usa service_role.
alter table public.bookings enable row level security;
-- (sin policies → solo service_role accede)
