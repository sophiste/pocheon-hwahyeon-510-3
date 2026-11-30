-- Supabase PostgreSQL Schema for Multi-Site Rural House Simulator (내땅3D)
-- Run this SQL once in Supabase SQL Editor, then set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env

create table if not exists public.site_projects (
  id text primary key,
  name text not null,
  address text not null default '',
  region text not null default '경기도 포천 · 북부 (중부1지역)',
  latitude double precision not null default 37.88,
  total_pyeong integer not null default 300,
  site_shape text not null default 'rectangle',
  road_side text not null default 'north',
  has_existing_nongmak boolean not null default false,
  config jsonb not null,
  budget_state jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security with public read/write for open MVP testing
alter table public.site_projects enable row level security;

create policy "Anyone can read site_projects"
  on public.site_projects for select
  using (true);

create policy "Anyone can insert site_projects"
  on public.site_projects for insert
  with check (true);

create policy "Anyone can update site_projects"
  on public.site_projects for update
  using (true);

create policy "Anyone can delete site_projects"
  on public.site_projects for delete
  using (true);
