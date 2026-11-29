-- ============================================================================
-- PearlPulse Admin Panel Migration (Run in Supabase SQL Editor)
-- ============================================================================
-- Safe to run on an existing PearlPulse database. Adds RBAC, fraud tracking,
-- notifications, login logs, balance adjustments, providers, promo codes,
-- ticket conversation threads, announcements, platform settings & audit logs.

create extension if not exists "pgcrypto";

-- 1. Extend profiles with RBAC, ban & risk columns
alter table public.profiles
  add column if not exists role text not null default 'user' check (role in ('user', 'admin')),
  add column if not exists is_banned boolean not null default false,
  add column if not exists ban_reason text,
  add column if not exists last_ip text,
  add column if not exists is_vpn_flagged boolean not null default false,
  add column if not exists risk_score integer not null default 0;

-- Helper function for non-recursive Admin RLS checks
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. Extend payout_requests with admin review & custom notification metadata
alter table public.payout_requests
  drop constraint if exists payout_requests_status_check;

alter table public.payout_requests
  add constraint payout_requests_status_check
  check (status in ('pending', 'waiting', 'approved', 'rejected', 'delivered', 'processing', 'failed'));

alter table public.payout_requests
  alter column status set default 'pending';

alter table public.payout_requests
  add column if not exists admin_note text,
  add column if not exists reviewed_by uuid references public.profiles(id) on delete set null,
  add column if not exists reviewed_at timestamptz;

-- 3. Extend support_tickets with closed status & priority
alter table public.support_tickets
  drop constraint if exists support_tickets_status_check;

alter table public.support_tickets
  add constraint support_tickets_status_check
  check (status in ('open', 'in_progress', 'resolved', 'closed'));

alter table public.support_tickets
  add column if not exists priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent'));

-- 4. User Notifications Table
create table if not exists public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'info' check (type in ('info', 'payout', 'warning', 'promo')),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists idx_notifications_user on public.user_notifications (user_id, created_at desc);

-- 5. User Login Logs Table (for User 360 & Anti-Fraud)
create table if not exists public.user_login_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  ip_address text not null,
  location text not null default 'Unknown',
  isp text not null default 'Unknown ISP',
  user_agent text not null default 'Web Browser',
  is_vpn boolean not null default false,
  status text not null default 'success' check (status in ('success', 'blocked', 'flagged')),
  created_at timestamptz not null default now()
);
create index if not exists idx_login_logs_user on public.user_login_logs (user_id, created_at desc);
create index if not exists idx_login_logs_ip on public.user_login_logs (ip_address);

-- 6. Manual Balance Adjustments Table
create table if not exists public.balance_adjustments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  admin_id uuid references public.profiles(id) on delete set null,
  amount_cents integer not null,
  reason text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_adjustments_user on public.balance_adjustments (user_id, created_at desc);

-- 7. Survey Providers Table
create table if not exists public.survey_providers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  is_active boolean not null default true,
  maintenance_mode boolean not null default false,
  commission_pct integer not null default 70 check (commission_pct between 10 and 100),
  total_completions integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. Promo Codes Table
create table if not exists public.promo_codes (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  bonus_cents integer not null check (bonus_cents > 0),
  max_uses integer not null default 100 check (max_uses > 0),
  uses_count integer not null default 0,
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 9. Support Ticket Conversation Messages
create table if not exists public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  sender_id uuid references public.profiles(id) on delete set null,
  sender_role text not null default 'user' check (sender_role in ('user', 'admin')),
  message text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_ticket_msgs_ticket on public.ticket_messages (ticket_id, created_at asc);

-- 10. Global Announcements Table
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  variant text not null default 'info' check (variant in ('info', 'promo', 'maintenance', 'warning')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 11. Platform Settings Singleton Table
create table if not exists public.platform_settings (
  id integer primary key default 1 check (id = 1),
  auto_hold_threshold_cents integer not null default 2500,
  referral_commission_pct integer not null default 10,
  referral_signup_bonus_cents integer not null default 150,
  demo_dashboard_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.platform_settings
  add column if not exists demo_dashboard_enabled boolean not null default true;

insert into public.platform_settings (id, auto_hold_threshold_cents, referral_commission_pct, referral_signup_bonus_cents, demo_dashboard_enabled)
values (1, 2500, 10, 150, true)
on conflict (id) do nothing;

-- 12. Admin Audit Logs (Immutable)
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.profiles(id) on delete set null,
  admin_email text not null,
  action text not null,
  target_type text not null,
  target_id text not null,
  details text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_audit_created on public.admin_audit_logs (created_at desc);

-- 13. Enable RLS & Admin Policies
alter table public.user_notifications enable row level security;
alter table public.user_login_logs enable row level security;
alter table public.balance_adjustments enable row level security;
alter table public.survey_providers enable row level security;
alter table public.promo_codes enable row level security;
alter table public.ticket_messages enable row level security;
alter table public.announcements enable row level security;
alter table public.platform_settings enable row level security;
alter table public.admin_audit_logs enable row level security;

-- Admin full access policies on core & new tables
create policy "Admins manage all profiles" on public.profiles for all using (public.is_admin());
create policy "Admins manage all surveys" on public.surveys for all using (public.is_admin());
create policy "Admins view all completions" on public.survey_completions for select using (public.is_admin());
create policy "Admins manage all rewards" on public.rewards for all using (public.is_admin());
create policy "Admins manage all payouts" on public.payout_requests for all using (public.is_admin());
create policy "Admins view all referrals" on public.referrals for select using (public.is_admin());
create policy "Admins manage all support tickets" on public.support_tickets for all using (public.is_admin());

create policy "Users read own notifications" on public.user_notifications for select using (auth.uid() = user_id);
create policy "Users mark own notifications read" on public.user_notifications for update using (auth.uid() = user_id);
create policy "Admins manage all notifications" on public.user_notifications for all using (public.is_admin());

create policy "Users view own login logs" on public.user_login_logs for select using (auth.uid() = user_id);
create policy "Admins manage all login logs" on public.user_login_logs for all using (public.is_admin());

create policy "Users view own adjustments" on public.balance_adjustments for select using (auth.uid() = user_id);
create policy "Admins manage adjustments" on public.balance_adjustments for all using (public.is_admin());

create policy "Anyone reads active providers" on public.survey_providers for select using (true);
create policy "Admins manage providers" on public.survey_providers for all using (public.is_admin());

create policy "Authenticated reads active promos" on public.promo_codes for select using (is_active = true or public.is_admin());
create policy "Admins manage promo codes" on public.promo_codes for all using (public.is_admin());

create policy "Users view own ticket messages" on public.ticket_messages for select
  using (exists (select 1 from public.support_tickets t where t.id = ticket_id and t.user_id = auth.uid()));
create policy "Users reply to own tickets" on public.ticket_messages for insert
  with check (exists (select 1 from public.support_tickets t where t.id = ticket_id and t.user_id = auth.uid()));
create policy "Admins manage ticket messages" on public.ticket_messages for all using (public.is_admin());

create policy "Anyone reads active announcements" on public.announcements for select using (is_active = true or public.is_admin());
create policy "Admins manage announcements" on public.announcements for all using (public.is_admin());

create policy "Anyone reads platform settings" on public.platform_settings for select using (true);
create policy "Admins update platform settings" on public.platform_settings for all using (public.is_admin());

create policy "Admins read/insert audit logs" on public.admin_audit_logs for all using (public.is_admin());

-- 14. Seed initial Survey Providers & Promo Codes
insert into public.survey_providers (name, slug, is_active, maintenance_mode, commission_pct, total_completions)
values
  ('PrimeInsights Research', 'prime-insights', true, false, 75, 1420),
  ('BitLabs Surveys', 'bitlabs', true, false, 70, 980),
  ('CPX Research', 'cpx-research', true, false, 72, 1185),
  ('TheoremReach', 'theoremreach', true, true, 65, 430)
on conflict (slug) do nothing;

insert into public.promo_codes (code, bonus_cents, max_uses, uses_count, is_active)
values
  ('PEARL100', 100, 500, 142, true),
  ('WELCOME250', 250, 200, 88, true)
on conflict (code) do nothing;

-- ============================================================================
-- HOW TO ASSIGN ADMIN ROLE TO YOUR ACCOUNT:
-- Run the following SQL replacing the email with your registered user email:
--   update public.profiles set role = 'admin' where email = 'you@example.com';
-- ============================================================================
