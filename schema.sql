-- ============================================================================
-- PearlPulse (Modern Pearl White Survey & Rewards Platform) - Supabase Schema
-- ============================================================================
-- Run this script in your Supabase Project SQL Editor.
-- It creates all tables, indexes, triggers, Row Level Security (RLS) policies,
-- and initial seed data for surveys and rewards.

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Helper Trigger for updated_at
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. Profiles Table (1:1 with auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null default 'Pearl Member',
  language text not null default 'en',
  balance_cents integer not null default 0 check (balance_cents >= 0),
  lifetime_earned_cents integer not null default 0 check (lifetime_earned_cents >= 0),
  level integer not null default 0 check (level >= 0),
  xp_points integer not null default 0 check (xp_points >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  invite_code text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  referred_by text,
  newsletter_opt_in boolean not null default false,
  push_opt_in boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create profile when a new Supabase user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, referred_by)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, 'Member'), '@', 1)),
    new.raw_user_meta_data->>'invite_code'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 3. Surveys Table
-- ----------------------------------------------------------------------------
create table if not exists public.surveys (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null default 'Consumer Insights',
  payout_cents integer not null check (payout_cents > 0),
  loi_minutes integer not null check (loi_minutes > 0),
  rating numeric(2,1) not null default 5.0,
  review_count integer not null default 0,
  match_score integer not null default 50,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_surveys_active_score on public.surveys (is_active, match_score desc);

-- ----------------------------------------------------------------------------
-- 4. Survey Completions Table
-- ----------------------------------------------------------------------------
create table if not exists public.survey_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  survey_id uuid not null references public.surveys(id) on delete cascade,
  payout_cents integer not null check (payout_cents >= 0),
  status text not null default 'completed' check (status in ('completed', 'disqualified', 'pending')),
  user_rating integer check (user_rating between 1 and 5),
  completed_at timestamptz not null default now()
);

create index if not exists idx_completions_user on public.survey_completions (user_id, completed_at desc);

-- ----------------------------------------------------------------------------
-- 5. Rewards Catalog Table
-- ----------------------------------------------------------------------------
create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  provider text not null,
  category text not null check (category in ('cash', 'gift_cards', 'credit_card', 'donations')),
  min_cents integer not null check (min_cents > 0),
  max_cents integer not null check (max_cents >= min_cents),
  denominations_cents integer[] not null default '{500,1000,2500,5000}',
  delivery_estimate text not null default '< 30 min',
  accent_color text not null default '#1E1B4B',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 6. Payout Requests Table
-- ----------------------------------------------------------------------------
create table if not exists public.payout_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  reward_id uuid not null references public.rewards(id) on delete restrict,
  amount_cents integer not null check (amount_cents > 0),
  destination_email text not null,
  status text not null default 'delivered' check (status in ('pending', 'processing', 'delivered', 'failed')),
  voucher_code text,
  created_at timestamptz not null default now()
);

create index if not exists idx_payouts_user on public.payout_requests (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 7. Referrals Table
-- ----------------------------------------------------------------------------
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles(id) on delete cascade,
  referred_user_id uuid references public.profiles(id) on delete set null,
  referred_email text not null,
  bonus_cents integer not null default 150 check (bonus_cents >= 0),
  claimed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_referrals_referrer on public.referrals (referrer_id);

-- ----------------------------------------------------------------------------
-- 8. Support Tickets Table
-- ----------------------------------------------------------------------------
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved')),
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 9. Row Level Security (RLS) Policies
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.surveys enable row level security;
alter table public.survey_completions enable row level security;
alter table public.rewards enable row level security;
alter table public.payout_requests enable row level security;
alter table public.referrals enable row level security;
alter table public.support_tickets enable row level security;

-- Profiles: Users can read and update only their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Surveys: Public/authenticated read for active surveys
create policy "Anyone can view active surveys"
  on public.surveys for select
  using (is_active = true);

-- Survey Completions: Users manage only their own records
create policy "Users can view own survey completions"
  on public.survey_completions for select
  using (auth.uid() = user_id);

create policy "Users can insert own survey completions"
  on public.survey_completions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own survey completion rating"
  on public.survey_completions for update
  using (auth.uid() = user_id);

-- Rewards: Public/authenticated read for active rewards
create policy "Anyone can view active rewards"
  on public.rewards for select
  using (is_active = true);

-- Payout Requests: Users view and create only their own payout requests
create policy "Users can view own payout requests"
  on public.payout_requests for select
  using (auth.uid() = user_id);

create policy "Users can create own payout requests"
  on public.payout_requests for insert
  with check (auth.uid() = user_id);

-- Referrals: Users view and claim their own referrals
create policy "Users can view own referrals"
  on public.referrals for select
  using (auth.uid() = referrer_id);

create policy "Users can update own referrals"
  on public.referrals for update
  using (auth.uid() = referrer_id);

-- Support Tickets: Users can view their own tickets and create tickets
create policy "Users can view own support tickets"
  on public.support_tickets for select
  using (auth.uid() = user_id);

create policy "Users can create support tickets"
  on public.support_tickets for insert
  with check (auth.uid() = user_id or user_id is null);

-- ----------------------------------------------------------------------------
-- 10. Seed Data (Surveys & Rewards)
-- ----------------------------------------------------------------------------
insert into public.surveys (title, description, category, payout_cents, loi_minutes, rating, review_count, match_score, is_featured)
values
  ('Luxury Retail & E-Commerce Experience', 'Share your shopping preferences for fashion, electronics, and direct-to-consumer brands.', 'Retail & Fashion', 329, 12, 5.0, 175, 92, true),
  ('Digital Banking & Mobile Wallets 2026', 'Evaluate modern fintech apps, instant transfer speed, and reward card perks.', 'Finance', 189, 11, 5.0, 25, 78, false),
  ('Daily Streaming & Entertainment Habits', 'Quick pulse check on streaming subscriptions, podcasts, and mobile gaming.', 'Media', 133, 4, 5.0, 40, 63, false),
  ('AI Productivity Tools in Daily Work', 'Tell software creators which AI assistants save you the most time.', 'Technology', 245, 9, 4.9, 88, 84, false),
  ('Sustainable Packaging & Grocery Trends', 'Rate eco-friendly packaging options on everyday household products.', 'Sustainability', 110, 7, 4.8, 19, 54, false),
  ('Quick Brand Awareness Check', 'A 5-minute snapshot of household beverage and snack brands you recognize.', 'Consumer Goods', 70, 6, 4.9, 40, 47, false),
  ('Next-Gen Travel & Hospitality Preferences', 'Help airlines and boutique hotels design better loyalty perks for travelers.', 'Travel', 415, 14, 5.0, 112, 95, false),
  ('Smartphone Camera & Battery Priorities', 'Rank hardware features that matter most for your next smartphone upgrade.', 'Hardware', 165, 8, 4.8, 63, 71, false),
  ('Wellness, Fitness & Wearables Study', 'Share insights on fitness trackers, sleep coaching, and nutrition apps.', 'Health', 210, 10, 4.9, 52, 69, false)
on conflict do nothing;

insert into public.rewards (name, provider, category, min_cents, max_cents, denominations_cents, delivery_estimate, accent_color)
values
  ('PayPal Instant Cash', 'PayPal', 'cash', 500, 10000, '{500,1000,2500,5000,10000}', '< 15 min', '#1E1B4B'),
  ('Direct Bank Transfer (ACH/SEPA)', 'PearlPay', 'cash', 500, 20000, '{500,1000,2500,5000,10000}', '< 30 min', '#0F172A'),
  ('Binance Pay (USDT / BNB)', 'Binance', 'cash', 100, 25000, '{100,500,1000,2500,5000,10000}', 'Instant', '#181A20'),
  ('Bitcoin (BTC) Wallet', 'Bitcoin', 'cash', 500, 25000, '{500,1000,2500,5000,10000}', '< 15 min', '#1E1B4B'),
  ('Litecoin (LTC) Instant', 'Litecoin', 'cash', 100, 15000, '{100,500,1000,2500,5000}', '< 5 min', '#1E3A8A'),
  ('TRON (TRX) Network', 'TRON', 'cash', 100, 15000, '{100,500,1000,2500,5000}', 'Instant', '#7F1D1D'),
  ('Virtual Visa Prepaid Card', 'Visa', 'credit_card', 500, 5000, '{500,1000,2500,5000}', 'Instant', '#1E3A8A'),
  ('Virtual Mastercard Prestige', 'Mastercard', 'credit_card', 500, 10000, '{500,1000,2500,5000,10000}', 'Instant', '#B45309'),
  ('Amazon Gift Card', 'Amazon', 'gift_cards', 100, 10000, '{100,500,1000,2500,5000}', 'Instant', '#111827'),
  ('Apple Store & App Store', 'Apple', 'gift_cards', 500, 10000, '{500,1000,2500,5000}', 'Instant', '#1F2937'),
  ('Starbucks Reserve Card', 'Starbucks', 'gift_cards', 500, 5000, '{500,1000,2500,5000}', 'Instant', '#065F46'),
  ('Spotify Premium Credit', 'Spotify', 'gift_cards', 500, 3000, '{500,1000,3000}', 'Instant', '#047857'),
  ('Uber & Uber Eats Pass', 'Uber', 'gift_cards', 500, 5000, '{500,1000,2500,5000}', 'Instant', '#111827'),
  ('Target E-Gift Card', 'Target', 'gift_cards', 500, 10000, '{500,1000,2500,5000}', 'Instant', '#991B1B'),
  ('Clean Water Initiative', 'Charity: Water', 'donations', 100, 5000, '{100,500,1000,2500,5000}', 'Instant Receipt', '#0E7490'),
  ('Global Reforestation Fund', 'One Tree Planted', 'donations', 100, 5000, '{100,500,1000,2500,5000}', 'Instant Receipt', '#166534')
on conflict do nothing;
