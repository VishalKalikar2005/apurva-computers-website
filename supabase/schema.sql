-- Apurva Computers & Laptops (ACL) - Appointments Schema
-- Run this script in your Supabase project's SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  submission_id text unique,
  full_name text not null,
  mobile_number text not null,
  email text not null,
  device_type text not null,
  brand text,
  service_required text not null,
  problem_description text not null,
  preferred_date date not null,
  preferred_time text not null,
  additional_notes text,
  status text not null default 'Pending' check (
    status in ('Pending', 'Contacted', 'Confirmed', 'Completed', 'Cancelled')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_appointments_created_at
  on public.appointments (created_at desc);

create index if not exists idx_appointments_status
  on public.appointments (status);

-- Enable Row Level Security so public/anon keys cannot read customer PII.
-- Server API routes authenticate using SUPABASE_SERVICE_ROLE_KEY.
alter table public.appointments enable row level security;
