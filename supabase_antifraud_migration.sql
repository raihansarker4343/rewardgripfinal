-- ============================================================================
-- PearlPulse Advanced Anti-Fraud Migration (ProxyCheck + Latency/Speed)
-- ============================================================================
-- Run this in your Supabase SQL Editor. Safe to run incrementally.

alter table public.profiles
  add column if not exists last_ip text,
  add column if not exists ip_country text,
  add column if not exists isp text,
  add column if not exists is_vpn_flagged boolean not null default false,
  add column if not exists is_proxy_suspected boolean not null default false,
  add column if not exists last_latency_ms integer,
  add column if not exists last_speed_mbps numeric(6,2),
  add column if not exists risk_score integer not null default 0;

alter table public.user_login_logs
  add column if not exists event_type text not null default 'signin' check (event_type in ('signup', 'signin', 'cashout')),
  add column if not exists country text,
  add column if not exists city text,
  add column if not exists latency_ms integer,
  add column if not exists speed_mbps numeric(6,2),
  add column if not exists browser_timezone text,
  add column if not exists ip_timezone text,
  add column if not exists risk_score integer not null default 0,
  add column if not exists fraud_reasons text[] not null default '{}';
