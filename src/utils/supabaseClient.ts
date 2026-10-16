import { createClient } from '@supabase/supabase-js';

export const SUPABASE_PROJECT_ID = 'srswwarmojzbbohevjkw';
export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://srswwarmojzbbohevjkw.supabase.co';
export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_U7T-p3H2seq_p12OzLUGgA_sn7_jQuu';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

export const SUPABASE_SQL_SETUP = `-- Supabase Backend Tables for Astrologer Kumarappa Portal
-- Run this once in your Supabase Dashboard -> SQL Editor (https://supabase.com/dashboard/project/srswwarmojzbbohevjkw/sql)

-- 1. Table for site settings (Admin Password/PIN & Custom Hero Photo)
create table if not exists public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Table for client reviews
create table if not exists public.reviews (
  id text primary key,
  name text not null,
  kannada_name text,
  place text,
  kannada_place text,
  service text,
  kannada_service text,
  quote text not null,
  kannada_quote text,
  rating integer default 5,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Table for client inquiries & bookings
create table if not exists public.inquiries (
  id text primary key,
  full_name text not null,
  phone_number text not null,
  city text,
  service_type text,
  date_of_birth text,
  time_of_birth text,
  time_period text,
  place_of_birth text,
  notes text,
  status text default 'New',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Enable Row Level Security (RLS)
alter table public.site_settings enable row level security;
alter table public.reviews enable row level security;
alter table public.inquiries enable row level security;

-- 5. Set up open access policies for public website and admin portal
drop policy if exists "Allow all access to site_settings" on public.site_settings;
create policy "Allow all access to site_settings" on public.site_settings for all using (true) with check (true);

drop policy if exists "Allow all access to reviews" on public.reviews;
create policy "Allow all access to reviews" on public.reviews for all using (true) with check (true);

drop policy if exists "Allow all access to inquiries" on public.inquiries;
create policy "Allow all access to inquiries" on public.inquiries for all using (true) with check (true);
`;
