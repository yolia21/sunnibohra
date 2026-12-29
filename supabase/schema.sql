-- Supabase schema for The International Sunni Bohra Heritage Portal Moderation Queue
-- Run this SQL in the Supabase SQL Editor when enabling Supabase persistence.

create table if not exists public.community_submissions (
  id text primary key,
  type text not null check (type in ('archive', 'notable')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'denied')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewer_note text,
  payload jsonb not null
);

create index if not exists idx_community_submissions_status
  on public.community_submissions (status, submitted_at desc);

create index if not exists idx_community_submissions_type_status
  on public.community_submissions (type, status);

-- Enable Row Level Security (only service role key used by Next.js server routes can mutate)
alter table public.community_submissions enable row level security;

create policy "Public can read approved submissions"
  on public.community_submissions
  for select
  using (status = 'approved');
