export type RewardCategory = "cash" | "gift_cards" | "credit_card" | "donations";
export type UserRole = "user" | "admin";
export type PayoutStatus =
  | "pending"
  | "waiting"
  | "approved"
  | "rejected"
  | "delivered"
  | "processing"
  | "failed";
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "normal" | "high" | "urgent";

export interface Profile {
  id: string;
  email: string;
  display_name: string;
  language: string;
  role: UserRole;
  is_banned: boolean;
  ban_reason?: string | null;
  last_ip?: string | null;
  ip_country?: string | null;
  isp?: string | null;
  is_vpn_flagged?: boolean;
  is_proxy_suspected?: boolean;
  last_latency_ms?: number | null;
  last_speed_mbps?: number | null;
  risk_score?: number;
  balance_cents: number;
  lifetime_earned_cents: number;
  level: number;
  xp_points: number;
  streak_days: number;
  invite_code: string;
  referred_by: string | null;
  newsletter_opt_in: boolean;
  push_opt_in: boolean;
  created_at?: string;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  category: string;
  payout_cents: number;
  loi_minutes: number;
  rating: number;
  review_count: number;
  match_score: number;
  is_featured: boolean;
  is_active: boolean;
}

export interface SurveyCompletion {
  id: string;
  user_id: string;
  survey_id: string;
  survey_title?: string;
  provider_name?: string;
  payout_cents: number;
  status: "completed" | "disqualified" | "pending";
  user_rating: number | null;
  completed_at: string;
}

export interface Reward {
  id: string;
  name: string;
  provider: string;
  category: RewardCategory;
  min_cents: number;
  max_cents: number;
  denominations_cents: number[];
  delivery_estimate: string;
  accent_color: string;
  is_active: boolean;
}

export interface PayoutRequest {
  id: string;
  user_id: string;
  user_email?: string;
  user_name?: string;
  reward_id: string;
  reward_name?: string;
  amount_cents: number;
  destination_email: string;
  status: PayoutStatus;
  voucher_code: string | null;
  admin_note?: string | null;
  reviewed_by?: string | null;
  reviewed_at?: string | null;
  created_at: string;
}

export interface Referral {
  id: string;
  referrer_id: string;
  referred_email: string;
  bonus_cents: number;
  claimed: boolean;
  created_at: string;
}

export interface TicketMessage {
  id: string;
  ticket_id: string;
  sender_id: string | null;
  sender_role: "user" | "admin";
  message: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string | null;
  email: string;
  subject: string;
  message: string;
  status: TicketStatus;
  priority?: TicketPriority;
  messages?: TicketMessage[];
  created_at: string;
}

export interface UserNotification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "info" | "payout" | "warning" | "promo";
  is_read: boolean;
  created_at: string;
}

export interface LoginLog {
  id: string;
  user_id: string;
  event_type?: "signup" | "signin" | "cashout";
  ip_address: string;
  country?: string;
  city?: string;
  location: string;
  isp: string;
  user_agent: string;
  is_vpn: boolean;
  latency_ms?: number | null;
  speed_mbps?: number | null;
  browser_timezone?: string | null;
  ip_timezone?: string | null;
  risk_score?: number;
  fraud_reasons?: string[];
  status: "success" | "blocked" | "flagged";
  created_at: string;
}

export interface BalanceAdjustment {
  id: string;
  user_id: string;
  admin_id: string | null;
  amount_cents: number;
  reason: string;
  created_at: string;
}

export interface SurveyProvider {
  id: string;
  name: string;
  slug: string;
  is_active: boolean;
  maintenance_mode: boolean;
  commission_pct: number;
  total_completions: number;
}

export interface PromoCode {
  id: string;
  code: string;
  bonus_cents: number;
  max_uses: number;
  uses_count: number;
  expires_at: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  variant: "info" | "promo" | "maintenance" | "warning";
  is_active: boolean;
  created_at: string;
}

export interface PlatformSettings {
  auto_hold_threshold_cents: number;
  referral_commission_pct: number;
  referral_signup_bonus_cents: number;
  demo_dashboard_enabled: boolean;
}

export interface AdminAuditLog {
  id: string;
  admin_id: string | null;
  admin_email: string;
  action: string;
  target_type: string;
  target_id: string;
  details: string;
  created_at: string;
}
