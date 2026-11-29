"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_DEMO_PROFILE,
  DEFAULT_DEMO_REFERRALS,
  SEED_ADJUSTMENTS,
  SEED_ADMIN_PAYOUTS,
  SEED_ADMIN_USERS,
  SEED_ANNOUNCEMENTS,
  SEED_AUDIT_LOGS,
  SEED_COMPLETIONS,
  SEED_LOGIN_LOGS,
  SEED_NOTIFICATIONS,
  SEED_PLATFORM_SETTINGS,
  SEED_PROMO_CODES,
  SEED_PROVIDERS,
  SEED_REWARDS,
  SEED_SUPPORT_TICKETS,
  SEED_SURVEYS,
} from "@/data/seed-data";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { measureNetworkTelemetry } from "@/hooks/useNetworkCheck";
import type { FraudCheckResult, FraudEventType } from "@/lib/fraudCheck";
import type {
  AdminAuditLog,
  Announcement,
  BalanceAdjustment,
  LoginLog,
  PayoutRequest,
  PayoutStatus,
  PlatformSettings,
  Profile,
  PromoCode,
  Referral,
  Reward,
  SupportTicket,
  Survey,
  SurveyCompletion,
  SurveyProvider,
  TicketPriority,
  TicketStatus,
  UserNotification,
} from "@/types/database";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error";
}

interface AppStateContextValue {
  profile: Profile;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  isLoading: boolean;
  surveys: Survey[];
  rewards: Reward[];
  completions: SurveyCompletion[];
  payouts: PayoutRequest[];
  referrals: Referral[];
  tickets: SupportTicket[];
  notifications: UserNotification[];
  announcements: Announcement[];
  toasts: ToastItem[];
  // Admin datasets
  adminUsers: Profile[];
  adminPayouts: PayoutRequest[];
  loginLogs: LoginLog[];
  adjustments: BalanceAdjustment[];
  providers: SurveyProvider[];
  promoCodes: PromoCode[];
  platformSettings: PlatformSettings;
  auditLogs: AdminAuditLog[];
  // User actions
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;
  setLanguage: (lang: string) => void;
  signInDemo: (email?: string, inviteCode?: string) => boolean;
  signInWithPassword: (
    email: string,
    password: string
  ) => Promise<{ error: string | null }>;
  signUpWithPassword: (
    email: string,
    password: string,
    inviteCode?: string
  ) => Promise<{ error: string | null }>;
  signInWithOAuth: (
    provider: "google" | "apple" | "facebook"
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  completeSurvey: (survey: Survey, userRating: number | null) => Promise<void>;
  requestPayout: (
    reward: Reward,
    amountCents: number,
    destinationEmail: string
  ) => Promise<{ payout: PayoutRequest | null; error: string | null }>;
  claimReferralBonus: (referralId: string) => Promise<void>;
  updateProfileSettings: (updates: Partial<Profile>) => Promise<void>;
  submitSupportTicket: (
    subject: string,
    message: string,
    priority?: TicketPriority
  ) => Promise<void>;
  claimPlaytimeBonus: (gameName: string, bonusCents: number) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  // Admin actions
  updatePayoutStatus: (
    payoutId: string,
    status: PayoutStatus,
    customMessage?: string
  ) => Promise<void>;
  sendUserNotification: (
    userId: string,
    title: string,
    message: string,
    type?: UserNotification["type"]
  ) => Promise<void>;
  toggleUserBan: (
    userId: string,
    ban: boolean,
    reason?: string
  ) => Promise<void>;
  adjustUserBalance: (
    userId: string,
    deltaCents: number,
    reason: string
  ) => Promise<void>;
  toggleRewardActive: (rewardId: string, active: boolean) => Promise<void>;
  updateRewardThreshold: (
    rewardId: string,
    minCents: number,
    maxCents: number
  ) => Promise<void>;
  addRewardItem: (
    input: Omit<Reward, "id" | "is_active">
  ) => Promise<void>;
  toggleProvider: (
    providerId: string,
    field: "is_active" | "maintenance_mode",
    value: boolean
  ) => Promise<void>;
  updateProviderCommission: (
    providerId: string,
    commissionPct: number
  ) => Promise<void>;
  createPromoCode: (input: {
    code: string;
    bonus_cents: number;
    max_uses: number;
    expires_at: string | null;
  }) => Promise<void>;
  togglePromoCode: (promoId: string, active: boolean) => Promise<void>;
  replyToTicket: (
    ticketId: string,
    message: string,
    senderRole?: "admin" | "user"
  ) => Promise<void>;
  updateTicketStatus: (
    ticketId: string,
    status: TicketStatus
  ) => Promise<void>;
  createAnnouncement: (
    title: string,
    message: string,
    variant: Announcement["variant"]
  ) => Promise<void>;
  toggleAnnouncement: (id: string, active: boolean) => Promise<void>;
  updatePlatformSettings: (
    updates: Partial<PlatformSettings>
  ) => Promise<void>;
}

const STORAGE_KEY = "pearlpulse_demo_state_v2";

const EMPTY_MEMBER_PROFILE: Profile = {
  id: "",
  email: "",
  display_name: "Member",
  language: "en",
  role: "user",
  is_banned: false,
  ban_reason: null,
  last_ip: null,
  ip_country: null,
  isp: null,
  is_vpn_flagged: false,
  is_proxy_suspected: false,
  last_latency_ms: null,
  last_speed_mbps: null,
  risk_score: 0,
  balance_cents: 0,
  lifetime_earned_cents: 0,
  level: 1,
  xp_points: 0,
  streak_days: 0,
  invite_code: "",
  referred_by: null,
  push_opt_in: false,
  newsletter_opt_in: false,
  created_at: "",
};

interface PersistedDemoState {
  profile: Profile;
  isAuthenticated: boolean;
  completions: SurveyCompletion[];
  payouts: PayoutRequest[];
  referrals: Referral[];
  tickets: SupportTicket[];
  notifications: UserNotification[];
  rewards: Reward[];
  adminUsers: Profile[];
  adminPayouts: PayoutRequest[];
  adjustments: BalanceAdjustment[];
  providers: SurveyProvider[];
  promoCodes: PromoCode[];
  announcements: Announcement[];
  platformSettings: PlatformSettings;
  auditLogs: AdminAuditLog[];
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function generateVoucherCode(provider: string): string {
  const prefix =
    provider.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 4) || "PRL";
  const segment = () =>
    Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${segment()}-${segment()}-${segment()}`;
}

function generateInviteCode(uid?: string): string {
  const clean = (uid ?? "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  if (clean.length >= 6) {
    return `RG${clean.slice(0, 6)}`;
  }
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `RG${random}`;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>(EMPTY_MEMBER_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(!isSupabaseConfigured());
  const [isLoading, setIsLoading] = useState(true);
  const [surveys, setSurveys] = useState<Survey[]>(SEED_SURVEYS);
  const [rewards, setRewards] = useState<Reward[]>(SEED_REWARDS);
  const [completions, setCompletions] = useState<SurveyCompletion[]>([]);
  const [payouts, setPayouts] = useState<PayoutRequest[]>([]);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>(SEED_SUPPORT_TICKETS);
  const [notifications, setNotifications] = useState<UserNotification[]>([]);
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(SEED_ANNOUNCEMENTS);
  const [adminUsers, setAdminUsers] = useState<Profile[]>(SEED_ADMIN_USERS);
  const [adminPayouts, setAdminPayouts] =
    useState<PayoutRequest[]>(SEED_ADMIN_PAYOUTS);
  const [loginLogs, setLoginLogs] = useState<LoginLog[]>(SEED_LOGIN_LOGS);
  const [adjustments, setAdjustments] =
    useState<BalanceAdjustment[]>(SEED_ADJUSTMENTS);
  const [providers, setProviders] = useState<SurveyProvider[]>(SEED_PROVIDERS);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(SEED_PROMO_CODES);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(
    SEED_PLATFORM_SETTINGS
  );
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(SEED_AUDIT_LOGS);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const appendAudit = useCallback(
    (action: string, targetType: string, targetId: string, details: string) => {
      const entry: AdminAuditLog = {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        admin_id: profile.id,
        admin_email: profile.email,
        action,
        target_type: targetType,
        target_id: targetId,
        details,
        created_at: new Date().toISOString(),
      };
      setAuditLogs((prev) => [entry, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        void supabase.from("admin_audit_logs").insert({
          admin_id: profile.id,
          admin_email: profile.email,
          action,
          target_type: targetType,
          target_id: targetId,
          details,
        });
      }
    },
    [isDemoMode, profile.email, profile.id]
  );

  const runTelemetryFraudCheck = useCallback(
    async (
      userId: string,
      eventType: FraudEventType
    ): Promise<FraudCheckResult | null> => {
      try {
        const telemetry = await measureNetworkTelemetry();
        const res = await fetch("/api/antifraud/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            eventType,
            measuredLatencyMs: telemetry.measuredLatencyMs,
            downloadSpeedMbps: telemetry.downloadSpeedMbps,
            browserTimezone: telemetry.browserTimezone,
          }),
        });
        if (!res.ok) return null;
        const result = (await res.json()) as FraudCheckResult;

        const newLog: LoginLog = {
          id: `log-${Date.now()}`,
          user_id: userId,
          event_type: eventType,
          ip_address: result.ip_address,
          country: result.country,
          city: result.city,
          location: `${result.city}, ${result.isocode}`,
          isp: result.isp,
          user_agent:
            typeof navigator !== "undefined" ? navigator.userAgent : "Browser",
          is_vpn: result.is_vpn_flagged,
          latency_ms: result.latency_ms,
          speed_mbps: result.speed_mbps,
          browser_timezone: result.browser_timezone,
          ip_timezone: result.ip_timezone,
          risk_score: result.risk_score,
          fraud_reasons: result.fraud_reasons,
          status: result.is_vpn_flagged ? "flagged" : "success",
          created_at: new Date().toISOString(),
        };

        setLoginLogs((prev) => [newLog, ...prev]);
        setProfile((prev) => ({
          ...prev,
          last_ip: result.ip_address,
          ip_country: result.country,
          isp: result.isp,
          is_vpn_flagged: result.is_vpn_flagged,
          is_proxy_suspected: result.is_proxy_suspected,
          last_latency_ms: result.latency_ms,
          last_speed_mbps: result.speed_mbps,
          risk_score: result.risk_score,
        }));
        setAdminUsers((prev) =>
          prev.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  last_ip: result.ip_address,
                  ip_country: result.country,
                  isp: result.isp,
                  is_vpn_flagged: result.is_vpn_flagged,
                  is_proxy_suspected: result.is_proxy_suspected,
                  last_latency_ms: result.latency_ms,
                  last_speed_mbps: result.speed_mbps,
                  risk_score: result.risk_score,
                }
              : u
          )
        );
        return result;
      } catch {
        return null;
      }
    },
    []
  );

  const persistDemo = useCallback((next: PersistedDemoState) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      const supabase = createClient();

      if (supabase) {
        try {
          const [
            { data: surveyRows },
            { data: rewardRows },
            { data: annRows },
            { data: settingsRow },
            { data: authData },
          ] = await Promise.all([
            supabase
              .from("surveys")
              .select("*")
              .eq("is_active", true)
              .order("match_score", { ascending: false }),
            supabase
              .from("rewards")
              .select("*")
              .order("min_cents", { ascending: true }),
            supabase
              .from("announcements")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase.from("platform_settings").select("*").eq("id", 1).maybeSingle(),
            supabase.auth.getUser(),
          ]);

          if (!active) return;

          if (surveyRows && surveyRows.length > 0) {
            setSurveys(surveyRows as Survey[]);
          }
          if (rewardRows && rewardRows.length > 0) {
            setRewards(rewardRows as Reward[]);
          }
          if (annRows && annRows.length > 0) {
            setAnnouncements(annRows as Announcement[]);
          }
          if (settingsRow) {
            setPlatformSettings({
              ...SEED_PLATFORM_SETTINGS,
              ...(settingsRow as Partial<PlatformSettings>),
            });
          }

          if (authData.user) {
            setIsDemoMode(false);
            setIsAuthenticated(true);
            const uid = authData.user.id;
            const [
              { data: profileRow },
              { data: completionRows },
              { data: payoutRows },
              { data: referralRows },
              { data: notifRows },
              { data: ownLoginRows },
            ] = await Promise.all([
              supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
              supabase
                .from("survey_completions")
                .select("*")
                .eq("user_id", uid)
                .order("completed_at", { ascending: false }),
              supabase
                .from("payout_requests")
                .select("*")
                .eq("user_id", uid)
                .order("created_at", { ascending: false }),
              supabase
                .from("referrals")
                .select("*")
                .eq("referrer_id", uid)
                .order("created_at", { ascending: false }),
              supabase
                .from("user_notifications")
                .select("*")
                .eq("user_id", uid)
                .order("created_at", { ascending: false }),
              supabase
                .from("user_login_logs")
                .select("*")
                .eq("user_id", uid)
                .order("created_at", { ascending: false })
                .limit(5),
            ]);

            if (!active) return;

            const resolvedProfile: Profile = profileRow
              ? ({
                  ...EMPTY_MEMBER_PROFILE,
                  ...profileRow,
                  invite_code:
                    (profileRow.invite_code as string | null)?.trim() ||
                    generateInviteCode(uid),
                } as Profile)
              : {
                  ...EMPTY_MEMBER_PROFILE,
                  role: "user",
                  id: uid,
                  email: authData.user.email ?? "",
                  display_name:
                    (authData.user.user_metadata?.full_name as
                      | string
                      | undefined) ||
                    authData.user.email?.split("@")[0] ||
                    "Member",
                  invite_code: generateInviteCode(uid),
                };

            if (!profileRow?.invite_code) {
              void supabase
                .from("profiles")
                .update({ invite_code: resolvedProfile.invite_code })
                .eq("id", uid);
            }

            setProfile(resolvedProfile);
            if (!resolvedProfile.last_ip) {
              void runTelemetryFraudCheck(uid, "signin");
            }
            if (completionRows)
              setCompletions(completionRows as SurveyCompletion[]);
            if (payoutRows) setPayouts(payoutRows as PayoutRequest[]);
            if (referralRows) setReferrals(referralRows as Referral[]);
            if (notifRows) setNotifications(notifRows as UserNotification[]);
            if (ownLoginRows && ownLoginRows.length > 0) {
              setLoginLogs(ownLoginRows as LoginLog[]);
            }

            if (resolvedProfile.role === "admin") {
              const [
                { data: allUsers },
                { data: allPayouts },
                { data: allLogs },
                { data: allAdjs },
                { data: allProvs },
                { data: allPromos },
                { data: allTickets },
                { data: allAudits },
              ] = await Promise.all([
                supabase
                  .from("profiles")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase
                  .from("payout_requests")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase
                  .from("user_login_logs")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase
                  .from("balance_adjustments")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase.from("survey_providers").select("*"),
                supabase
                  .from("promo_codes")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase
                  .from("support_tickets")
                  .select("*")
                  .order("created_at", { ascending: false }),
                supabase
                  .from("admin_audit_logs")
                  .select("*")
                  .order("created_at", { ascending: false }),
              ]);
              if (!active) return;
              if (allUsers && allUsers.length > 0)
                setAdminUsers(allUsers as Profile[]);
              if (allPayouts && allPayouts.length > 0)
                setAdminPayouts(allPayouts as PayoutRequest[]);
              if (allLogs && allLogs.length > 0)
                setLoginLogs(allLogs as LoginLog[]);
              if (allAdjs && allAdjs.length > 0)
                setAdjustments(allAdjs as BalanceAdjustment[]);
              if (allProvs && allProvs.length > 0)
                setProviders(allProvs as SurveyProvider[]);
              if (allPromos && allPromos.length > 0)
                setPromoCodes(allPromos as PromoCode[]);
              if (allTickets && allTickets.length > 0)
                setTickets(allTickets as SupportTicket[]);
              if (allAudits && allAudits.length > 0)
                setAuditLogs(allAudits as AdminAuditLog[]);
            }

            setIsLoading(false);
            return;
          }
        } catch {
          // Fall back cleanly to local demo state
        }
      }

      if (typeof window !== "undefined") {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as PersistedDemoState;
            if (parsed.profile) setProfile(parsed.profile);
            if (typeof parsed.isAuthenticated === "boolean") {
              setIsAuthenticated(parsed.isAuthenticated);
            }
            if (Array.isArray(parsed.completions))
              setCompletions(parsed.completions);
            if (Array.isArray(parsed.payouts)) setPayouts(parsed.payouts);
            if (Array.isArray(parsed.referrals))
              setReferrals(parsed.referrals);
            if (Array.isArray(parsed.tickets)) setTickets(parsed.tickets);
            if (Array.isArray(parsed.notifications))
              setNotifications(parsed.notifications);
            if (Array.isArray(parsed.rewards)) setRewards(parsed.rewards);
            if (Array.isArray(parsed.adminUsers))
              setAdminUsers(parsed.adminUsers);
            if (Array.isArray(parsed.adminPayouts))
              setAdminPayouts(parsed.adminPayouts);
            if (Array.isArray(parsed.adjustments))
              setAdjustments(parsed.adjustments);
            if (Array.isArray(parsed.providers))
              setProviders(parsed.providers);
            if (Array.isArray(parsed.promoCodes))
              setPromoCodes(parsed.promoCodes);
            if (Array.isArray(parsed.announcements))
              setAnnouncements(parsed.announcements);
            if (parsed.platformSettings)
              setPlatformSettings({
                ...SEED_PLATFORM_SETTINGS,
                ...parsed.platformSettings,
              });
            if (Array.isArray(parsed.auditLogs))
              setAuditLogs(parsed.auditLogs);
          }
        } catch {
          // Ignore invalid JSON
        }
      }

      if (active) {
        setIsLoading(false);
      }
    }

    void hydrate();

    return () => {
      active = false;
    };
  }, [runTelemetryFraudCheck]);

  useEffect(() => {
    if (!isLoading && isDemoMode) {
      persistDemo({
        profile,
        isAuthenticated,
        completions,
        payouts,
        referrals,
        tickets,
        notifications,
        rewards,
        adminUsers,
        adminPayouts,
        adjustments,
        providers,
        promoCodes,
        announcements,
        platformSettings,
        auditLogs,
      });
    }
  }, [
    isLoading,
    isDemoMode,
    profile,
    isAuthenticated,
    completions,
    payouts,
    referrals,
    tickets,
    notifications,
    rewards,
    adminUsers,
    adminPayouts,
    adjustments,
    providers,
    promoCodes,
    announcements,
    platformSettings,
    auditLogs,
    persistDemo,
  ]);

  const setLanguage = useCallback(
    (lang: string) => {
      setProfile((prev) => ({ ...prev, language: lang }));
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        void supabase
          .from("profiles")
          .update({ language: lang })
          .eq("id", profile.id);
      }
    },
    [isDemoMode, profile.id]
  );

  const signInDemo = useCallback(
    (email?: string, inviteCode?: string): boolean => {
      if (!platformSettings.demo_dashboard_enabled) {
        pushToast({
          title: "Instant Demo Disabled",
          description:
            "The Instant Demo Dashboard has been disabled by an administrator.",
          variant: "error",
        });
        return false;
      }
      const cleanEmail = email?.trim() || DEFAULT_DEMO_PROFILE.email;
      const cleanName =
        cleanEmail === DEFAULT_DEMO_PROFILE.email
          ? "Pearl Admin"
          : cleanEmail.split("@")[0] || "Pearl Member";
      setIsDemoMode(true);
      setIsAuthenticated(true);
      if (typeof document !== "undefined") {
        document.cookie = "rg_demo_session=1; path=/; SameSite=Lax";
      }
      setCompletions(SEED_COMPLETIONS);
      setReferrals(DEFAULT_DEMO_REFERRALS);
      setNotifications(SEED_NOTIFICATIONS);
      setProfile({
        ...DEFAULT_DEMO_PROFILE,
        email: cleanEmail,
        display_name: cleanName,
        role: "admin",
        referred_by: inviteCode?.trim() || DEFAULT_DEMO_PROFILE.referred_by,
      });
      pushToast({
        title: "Welcome to rewardgrip.com",
        description: inviteCode
          ? "10% invite bonus activated for your first 10 surveys."
          : "Signed into your rewardgrip.com Admin-enabled Demo.",
        variant: "success",
      });
      return true;
    },
    [platformSettings.demo_dashboard_enabled, pushToast]
  );

  const signInWithPassword = useCallback(
    async (email: string, password: string) => {
      const supabase = createClient();
      if (!supabase) {
        const ok = signInDemo(email);
        return {
          error: ok
            ? null
            : "Instant Demo Dashboard is currently disabled by an administrator.",
        };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error: error.message };
      }

      if (data.user) {
        setIsDemoMode(false);
        setIsAuthenticated(true);
        const uid = data.user.id;
        const [
          { data: profileRow },
          { data: completionRows },
          { data: payoutRows },
          { data: referralRows },
          { data: notifRows },
          { data: ownLoginRows },
        ] = await Promise.all([
          supabase.from("profiles").select("*").eq("id", uid).maybeSingle(),
          supabase
            .from("survey_completions")
            .select("*")
            .eq("user_id", uid)
            .order("completed_at", { ascending: false }),
          supabase
            .from("payout_requests")
            .select("*")
            .eq("user_id", uid)
            .order("created_at", { ascending: false }),
          supabase
            .from("referrals")
            .select("*")
            .eq("referrer_id", uid)
            .order("created_at", { ascending: false }),
          supabase
            .from("user_notifications")
            .select("*")
            .eq("user_id", uid)
            .order("created_at", { ascending: false }),
          supabase
            .from("user_login_logs")
            .select("*")
            .eq("user_id", uid)
            .order("created_at", { ascending: false })
            .limit(5),
        ]);

        const ensuredCode =
          (profileRow?.invite_code as string | null)?.trim() ||
          generateInviteCode(uid);
        if (profileRow) {
          setProfile({
            ...EMPTY_MEMBER_PROFILE,
            ...profileRow,
            invite_code: ensuredCode,
          } as Profile);
        } else {
          setProfile({
            ...EMPTY_MEMBER_PROFILE,
            role: "user",
            id: uid,
            email: data.user.email ?? email,
            display_name: email.split("@")[0] || "Member",
            invite_code: ensuredCode,
          });
        }
        if (!profileRow?.invite_code) {
          void supabase
            .from("profiles")
            .update({ invite_code: ensuredCode })
            .eq("id", uid);
        }
        setCompletions((completionRows as SurveyCompletion[]) ?? []);
        setPayouts((payoutRows as PayoutRequest[]) ?? []);
        setReferrals((referralRows as Referral[]) ?? []);
        setNotifications((notifRows as UserNotification[]) ?? []);
        if (ownLoginRows && ownLoginRows.length > 0) {
          setLoginLogs(ownLoginRows as LoginLog[]);
        }
        void runTelemetryFraudCheck(uid, "signin");
      }

      pushToast({
        title: "Signed in successfully",
        description: "Your latest surveys are ready.",
        variant: "success",
      });
      return { error: null };
    },
    [pushToast, runTelemetryFraudCheck, signInDemo]
  );

  const signUpWithPassword = useCallback(
    async (email: string, password: string, inviteCode?: string) => {
      const supabase = createClient();
      if (!supabase) {
        const ok = signInDemo(email, inviteCode);
        return {
          error: ok
            ? null
            : "Instant Demo Dashboard is currently disabled by an administrator.",
        };
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: email.split("@")[0],
            invite_code: inviteCode || null,
          },
        },
      });

      if (error) {
        return { error: error.message };
      }

      if (data.user) {
        setIsDemoMode(false);
        setIsAuthenticated(true);
        setCompletions([]);
        setPayouts([]);
        setReferrals([]);
        setNotifications([]);
        const newUserId = data.user.id;
        const newUserEmail = data.user.email ?? email;
        const { data: createdProfile } = await supabase
          .from("profiles")
          .select("invite_code")
          .eq("id", newUserId)
          .maybeSingle();
        const ensuredCode =
          (createdProfile?.invite_code as string | null)?.trim() ||
          generateInviteCode(newUserId);
        if (!createdProfile?.invite_code) {
          void supabase
            .from("profiles")
            .update({ invite_code: ensuredCode })
            .eq("id", newUserId);
        }
        setProfile({
          ...EMPTY_MEMBER_PROFILE,
          role: "user",
          id: newUserId,
          email: newUserEmail,
          display_name: email.split("@")[0] || "Member",
          invite_code: ensuredCode,
          referred_by: inviteCode || null,
        });
        if (inviteCode?.trim()) {
          void fetch("/api/referrals/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              referredUserId: newUserId,
              referredEmail: newUserEmail,
              inviteCode: inviteCode.trim().toUpperCase(),
            }),
          }).catch(() => {});
        }
        void runTelemetryFraudCheck(newUserId, "signup");
      }

      pushToast({
        title: "Account created",
        description:
          "Welcome to rewardgrip.com! Start earning with your first survey.",
        variant: "success",
      });
      return { error: null };
    },
    [pushToast, runTelemetryFraudCheck, signInDemo]
  );

  const signInWithOAuth = useCallback(
    async (provider: "google" | "apple" | "facebook") => {
      const supabase = createClient();
      if (!supabase) {
        const ok = signInDemo(`${provider}.member@rewardgrip.com`);
        return {
          error: ok
            ? null
            : "Instant Demo Dashboard is currently disabled by an administrator.",
        };
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        return { error: error.message };
      }
      return { error: null };
    },
    [signInDemo]
  );

  const signOut = useCallback(async () => {
    const supabase = createClient();
    if (supabase && !isDemoMode) {
      await supabase.auth.signOut();
    }
    if (typeof document !== "undefined") {
      document.cookie = "rg_demo_session=; path=/; max-age=0; SameSite=Lax";
    }
    setIsAuthenticated(false);
    setIsDemoMode(false);
    setProfile(EMPTY_MEMBER_PROFILE);
    pushToast({
      title: "Signed out",
      description: "See you soon on rewardgrip.com.",
    });
  }, [isDemoMode, pushToast]);

  const completeSurvey = useCallback(
    async (survey: Survey, userRating: number | null) => {
      if (profile.is_banned) {
        pushToast({
          title: "Account suspended",
          description:
            profile.ban_reason ||
            "Your account is banned from completing surveys.",
          variant: "error",
        });
        return;
      }
      if (profile.is_vpn_flagged || (profile.risk_score ?? 0) >= 75) {
        pushToast({
          title: "VPN / Proxy Detected",
          description:
            "Surveys are blocked while high-risk proxy or VPN routing is active.",
          variant: "error",
        });
        return;
      }

      const bonusMultiplier = profile.referred_by ? 1.1 : 1;
      const earnedCents = Math.round(survey.payout_cents * bonusMultiplier);
      const nextXpRaw = profile.xp_points + 25;
      const leveledUp = nextXpRaw >= 100;
      const nextLevel = leveledUp ? profile.level + 1 : profile.level;
      const nextXp = leveledUp ? nextXpRaw - 100 : nextXpRaw;
      const nextStreak = Math.min(6, profile.streak_days + 1);

      const newCompletion: SurveyCompletion = {
        id: `comp-${Date.now()}`,
        user_id: profile.id,
        survey_id: survey.id,
        survey_title: survey.title,
        provider_name: "PrimeInsights Research",
        payout_cents: earnedCents,
        status: "completed",
        user_rating: userRating,
        completed_at: new Date().toISOString(),
      };

      const updatedProfile: Profile = {
        ...profile,
        balance_cents: profile.balance_cents + earnedCents,
        lifetime_earned_cents: profile.lifetime_earned_cents + earnedCents,
        level: nextLevel,
        xp_points: nextXp,
        streak_days: nextStreak,
      };

      setProfile(updatedProfile);
      setAdminUsers((prev) =>
        prev.map((u) => (u.id === profile.id ? updatedProfile : u))
      );
      setCompletions((prev) => [newCompletion, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await Promise.all([
          supabase.from("survey_completions").insert({
            user_id: profile.id,
            survey_id: survey.id,
            payout_cents: earnedCents,
            status: "completed",
            user_rating: userRating,
          }),
          supabase
            .from("profiles")
            .update({
              balance_cents: updatedProfile.balance_cents,
              lifetime_earned_cents: updatedProfile.lifetime_earned_cents,
              level: updatedProfile.level,
              xp_points: updatedProfile.xp_points,
              streak_days: updatedProfile.streak_days,
            })
            .eq("id", profile.id),
        ]);
      }

      pushToast({
        title: `+$${(earnedCents / 100).toFixed(2)} credited!`,
        description: leveledUp
          ? `Level ${nextLevel} unlocked! Your survey bonus increased.`
          : `+25 XP added and Day ${nextStreak}/6 streak updated.`,
        variant: "success",
      });
    },
    [isDemoMode, profile, pushToast]
  );

  const requestPayout = useCallback(
    async (reward: Reward, amountCents: number, destinationEmail: string) => {
      if (profile.is_banned) {
        return {
          payout: null,
          error:
            profile.ban_reason ||
            "Your account is suspended from submitting cashouts.",
        };
      }
      if (!reward.is_active) {
        return {
          payout: null,
          error: `${reward.name} is currently disabled by administrators.`,
        };
      }
      if (amountCents < reward.min_cents) {
        return {
          payout: null,
          error: `Minimum cashout for ${reward.name} is $${(reward.min_cents / 100).toFixed(2)}.`,
        };
      }
      if (amountCents > profile.balance_cents) {
        return {
          payout: null,
          error: "Insufficient balance for this denomination.",
        };
      }

      const fraudResult = await runTelemetryFraudCheck(profile.id, "cashout");
      const fraudHold = Boolean(
        fraudResult?.should_hold_cashout ||
          profile.is_vpn_flagged ||
          (profile.risk_score ?? 0) >= 75
      );
      const isAutoHold =
        fraudHold || amountCents >= platformSettings.auto_hold_threshold_cents;
      const initialStatus: PayoutStatus = isAutoHold ? "waiting" : "pending";
      const voucherCode = isAutoHold
        ? null
        : generateVoucherCode(reward.provider);

      const holdNote = fraudHold
        ? `Auto-held (Risk ${fraudResult?.risk_score ?? profile.risk_score ?? 75}/100): ${
            fraudResult?.fraud_reasons.join("; ") || "VPN / Proxy suspicion"
          }`
        : isAutoHold
          ? `Auto-held: exceeds $${(platformSettings.auto_hold_threshold_cents / 100).toFixed(2)} review threshold`
          : null;

      const payout: PayoutRequest = {
        id: `pay-${Date.now()}`,
        user_id: profile.id,
        user_email: profile.email,
        user_name: profile.display_name,
        reward_id: reward.id,
        reward_name: reward.name,
        amount_cents: amountCents,
        destination_email: destinationEmail,
        status: initialStatus,
        voucher_code: voucherCode,
        admin_note: holdNote,
        created_at: new Date().toISOString(),
      };

      const nextBalance = profile.balance_cents - amountCents;
      setProfile((prev) => ({ ...prev, balance_cents: nextBalance }));
      setAdminUsers((prev) =>
        prev.map((u) =>
          u.id === profile.id ? { ...u, balance_cents: nextBalance } : u
        )
      );
      setPayouts((prev) => [payout, ...prev]);
      setAdminPayouts((prev) => [payout, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await Promise.all([
          supabase.from("payout_requests").insert({
            user_id: profile.id,
            reward_id: reward.id,
            amount_cents: amountCents,
            destination_email: destinationEmail,
            status: initialStatus,
            voucher_code: voucherCode,
            admin_note: payout.admin_note,
          }),
          supabase
            .from("profiles")
            .update({ balance_cents: nextBalance })
            .eq("id", profile.id),
        ]);
      }

      pushToast({
        title: isAutoHold ? "Cashout placed in Waiting" : "Cashout submitted",
        description: isAutoHold
          ? `High-value request ($${(amountCents / 100).toFixed(2)}) queued for manual admin review.`
          : `$${(amountCents / 100).toFixed(2)} ${reward.name} is now Pending admin approval.`,
        variant: "success",
      });

      return { payout, error: null };
    },
    [
      isDemoMode,
      platformSettings.auto_hold_threshold_cents,
      profile.balance_cents,
      profile.display_name,
      profile.email,
      profile.id,
      profile.is_banned,
      profile.ban_reason,
      profile.is_vpn_flagged,
      profile.risk_score,
      pushToast,
      runTelemetryFraudCheck,
    ]
  );

  const claimReferralBonus = useCallback(
    async (referralId: string) => {
      const target = referrals.find((r) => r.id === referralId && !r.claimed);
      if (!target) return;

      const nextBalance = profile.balance_cents + target.bonus_cents;
      setReferrals((prev) =>
        prev.map((r) => (r.id === referralId ? { ...r, claimed: true } : r))
      );
      setProfile((prev) => ({
        ...prev,
        balance_cents: nextBalance,
        lifetime_earned_cents: prev.lifetime_earned_cents + target.bonus_cents,
      }));

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await Promise.all([
          supabase
            .from("referrals")
            .update({ claimed: true })
            .eq("id", referralId),
          supabase
            .from("profiles")
            .update({ balance_cents: nextBalance })
            .eq("id", profile.id),
        ]);
      }

      pushToast({
        title: "Referral bonus claimed",
        description: `+$${(target.bonus_cents / 100).toFixed(2)} added to your balance.`,
        variant: "success",
      });
    },
    [isDemoMode, profile.balance_cents, profile.id, pushToast, referrals]
  );

  const updateProfileSettings = useCallback(
    async (updates: Partial<Profile>) => {
      setProfile((prev) => ({ ...prev, ...updates }));
      setAdminUsers((prev) =>
        prev.map((u) => (u.id === profile.id ? { ...u, ...updates } : u))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("profiles").update(updates).eq("id", profile.id);
      }
      pushToast({
        title: "Settings saved",
        description: "Your profile preferences have been updated.",
        variant: "success",
      });
    },
    [isDemoMode, profile.id, pushToast]
  );

  const submitSupportTicket = useCallback(
    async (
      subject: string,
      message: string,
      priority: TicketPriority = "normal"
    ) => {
      const ticketId = `tkt-${Date.now()}`;
      const ticket: SupportTicket = {
        id: ticketId,
        user_id: profile.id,
        email: profile.email,
        subject,
        message,
        status: "open",
        priority,
        created_at: new Date().toISOString(),
        messages: [
          {
            id: `msg-${Date.now()}`,
            ticket_id: ticketId,
            sender_id: profile.id,
            sender_role: "user",
            message,
            created_at: new Date().toISOString(),
          },
        ],
      };
      setTickets((prev) => [ticket, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("support_tickets").insert({
          user_id: profile.id,
          email: profile.email,
          subject,
          message,
          priority,
        });
      }

      pushToast({
        title: "Support request received",
        description: "Our 24/7 concierge team will reply shortly.",
        variant: "success",
      });
    },
    [isDemoMode, profile.email, profile.id, pushToast]
  );

  const claimPlaytimeBonus = useCallback(
    async (gameName: string, bonusCents: number) => {
      if (profile.is_banned) return;
      const nextBalance = profile.balance_cents + bonusCents;
      setProfile((prev) => ({
        ...prev,
        balance_cents: nextBalance,
        lifetime_earned_cents: prev.lifetime_earned_cents + bonusCents,
        xp_points: Math.min(99, prev.xp_points + 10),
      }));

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("profiles")
          .update({ balance_cents: nextBalance })
          .eq("id", profile.id);
      }

      pushToast({
        title: "Playtime reward unlocked",
        description: `+$${(bonusCents / 100).toFixed(2)} credited for trying ${gameName}.`,
        variant: "success",
      });
    },
    [isDemoMode, profile.balance_cents, profile.id, profile.is_banned, pushToast]
  );

  const markAllNotificationsRead = useCallback(async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    const supabase = createClient();
    if (supabase && !isDemoMode) {
      await supabase
        .from("user_notifications")
        .update({ is_read: true })
        .eq("user_id", profile.id);
    }
  }, [isDemoMode, profile.id]);

  // ------------------------------------------------------------------
  // Admin Actions
  // ------------------------------------------------------------------

  const sendUserNotification = useCallback(
    async (
      userId: string,
      title: string,
      message: string,
      type: UserNotification["type"] = "payout"
    ) => {
      const notif: UserNotification = {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        user_id: userId,
        title,
        message,
        type,
        is_read: false,
        created_at: new Date().toISOString(),
      };
      setNotifications((prev) => [notif, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("user_notifications").insert({
          user_id: userId,
          title,
          message,
          type,
        });
      }
      appendAudit(
        "USER_NOTIFIED",
        "profile",
        userId,
        `${title}: ${message}`
      );
      pushToast({
        title: "Notification sent",
        description: "Message delivered to user's in-app notification center.",
        variant: "success",
      });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const updatePayoutStatus = useCallback(
    async (
      payoutId: string,
      status: PayoutStatus,
      customMessage?: string
    ) => {
      const target = adminPayouts.find((p) => p.id === payoutId);
      const voucherCode =
        status === "approved" && !target?.voucher_code
          ? generateVoucherCode(target?.reward_name ?? "PEARL")
          : (target?.voucher_code ?? null);
      const reviewedAt = new Date().toISOString();

      const patch = (list: PayoutRequest[]) =>
        list.map((p) =>
          p.id === payoutId
            ? {
                ...p,
                status,
                voucher_code: voucherCode,
                admin_note: customMessage ?? p.admin_note,
                reviewed_by: profile.id,
                reviewed_at: reviewedAt,
              }
            : p
        );

      setAdminPayouts(patch);
      setPayouts(patch);

      // Refund balance if rejected from pending/waiting
      if (
        status === "rejected" &&
        target &&
        (target.status === "pending" || target.status === "waiting")
      ) {
        setAdminUsers((prev) =>
          prev.map((u) =>
            u.id === target.user_id
              ? { ...u, balance_cents: u.balance_cents + target.amount_cents }
              : u
          )
        );
        if (target.user_id === profile.id) {
          setProfile((prev) => ({
            ...prev,
            balance_cents: prev.balance_cents + target.amount_cents,
          }));
        }
      }

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("payout_requests")
          .update({
            status,
            voucher_code: voucherCode,
            admin_note: customMessage ?? null,
            reviewed_by: profile.id,
            reviewed_at: reviewedAt,
          })
          .eq("id", payoutId);
      }

      if (target && customMessage?.trim()) {
        await sendUserNotification(
          target.user_id,
          `Cashout ${status.charAt(0).toUpperCase() + status.slice(1)}`,
          customMessage.trim(),
          status === "rejected" ? "warning" : "payout"
        );
      }

      appendAudit(
        `PAYOUT_${status.toUpperCase()}`,
        "payout_request",
        payoutId,
        `Marked $${((target?.amount_cents ?? 0) / 100).toFixed(2)} (${target?.reward_name ?? "Reward"}) as ${status}${customMessage ? ` — "${customMessage}"` : ""}`
      );

      pushToast({
        title: `Cashout ${status}`,
        description: `Request ${payoutId} updated.`,
        variant: status === "rejected" ? "default" : "success",
      });
    },
    [
      adminPayouts,
      appendAudit,
      isDemoMode,
      profile.id,
      pushToast,
      sendUserNotification,
    ]
  );

  const toggleUserBan = useCallback(
    async (userId: string, ban: boolean, reason?: string) => {
      const cleanReason = ban
        ? reason?.trim() || "Violated rewardgrip.com Terms of Service"
        : null;

      setAdminUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, is_banned: ban, ban_reason: cleanReason }
            : u
        )
      );
      if (userId === profile.id) {
        setProfile((prev) => ({
          ...prev,
          is_banned: ban,
          ban_reason: cleanReason,
        }));
      }

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("profiles")
          .update({ is_banned: ban, ban_reason: cleanReason })
          .eq("id", userId);
      }

      appendAudit(
        ban ? "USER_BANNED" : "USER_UNBANNED",
        "profile",
        userId,
        ban
          ? `Banned user ${userId}: ${cleanReason}`
          : `Unbanned user ${userId}`
      );

      pushToast({
        title: ban ? "User banned" : "User unbanned",
        description: ban
          ? "Earning & cashout access blocked."
          : "Account access restored.",
        variant: ban ? "default" : "success",
      });
    },
    [appendAudit, isDemoMode, profile.id, pushToast]
  );

  const adjustUserBalance = useCallback(
    async (userId: string, deltaCents: number, reason: string) => {
      if (!deltaCents) return;
      const adj: BalanceAdjustment = {
        id: `adj-${Date.now()}`,
        user_id: userId,
        admin_id: profile.id,
        amount_cents: deltaCents,
        reason,
        created_at: new Date().toISOString(),
      };
      setAdjustments((prev) => [adj, ...prev]);

      let nextBal = 0;
      setAdminUsers((prev) =>
        prev.map((u) => {
          if (u.id !== userId) return u;
          nextBal = Math.max(0, u.balance_cents + deltaCents);
          return {
            ...u,
            balance_cents: nextBal,
            lifetime_earned_cents:
              deltaCents > 0
                ? u.lifetime_earned_cents + deltaCents
                : u.lifetime_earned_cents,
          };
        })
      );

      if (userId === profile.id) {
        setProfile((prev) => ({
          ...prev,
          balance_cents: Math.max(0, prev.balance_cents + deltaCents),
          lifetime_earned_cents:
            deltaCents > 0
              ? prev.lifetime_earned_cents + deltaCents
              : prev.lifetime_earned_cents,
        }));
      }

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await Promise.all([
          supabase.from("balance_adjustments").insert({
            user_id: userId,
            admin_id: profile.id,
            amount_cents: deltaCents,
            reason,
          }),
          supabase
            .from("profiles")
            .update({ balance_cents: nextBal })
            .eq("id", userId),
        ]);
      }

      appendAudit(
        "BALANCE_ADJUSTED",
        "profile",
        userId,
        `${deltaCents >= 0 ? "+" : ""}$${(deltaCents / 100).toFixed(2)} — ${reason}`
      );

      pushToast({
        title: "Balance adjusted",
        description: `${deltaCents >= 0 ? "+" : "-"}$${(Math.abs(deltaCents) / 100).toFixed(2)} logged for user.`,
        variant: "success",
      });
    },
    [appendAudit, isDemoMode, profile.id, pushToast]
  );

  const toggleRewardActive = useCallback(
    async (rewardId: string, active: boolean) => {
      setRewards((prev) =>
        prev.map((r) => (r.id === rewardId ? { ...r, is_active: active } : r))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("rewards")
          .update({ is_active: active })
          .eq("id", rewardId);
      }
      appendAudit(
        active ? "REWARD_ENABLED" : "REWARD_DISABLED",
        "reward",
        rewardId,
        `${active ? "Enabled" : "Disabled"} reward item ${rewardId}`
      );
      pushToast({
        title: active ? "Reward enabled" : "Reward disabled",
        description: active
          ? "Now visible on the user cashout page."
          : "Hidden from user cashout page immediately.",
      });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const updateRewardThreshold = useCallback(
    async (rewardId: string, minCents: number, maxCents: number) => {
      setRewards((prev) =>
        prev.map((r) =>
          r.id === rewardId
            ? { ...r, min_cents: minCents, max_cents: maxCents }
            : r
        )
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("rewards")
          .update({ min_cents: minCents, max_cents: maxCents })
          .eq("id", rewardId);
      }
      appendAudit(
        "REWARD_UPDATED",
        "reward",
        rewardId,
        `Updated limits to $${(minCents / 100).toFixed(2)} – $${(maxCents / 100).toFixed(2)}`
      );
      pushToast({ title: "Reward limits updated", variant: "success" });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const addRewardItem = useCallback(
    async (input: Omit<Reward, "id" | "is_active">) => {
      const newReward: Reward = {
        ...input,
        id: `rew-${Date.now()}`,
        is_active: true,
      };
      setRewards((prev) => [...prev, newReward]);
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("rewards").insert({ ...input, is_active: true });
      }
      appendAudit(
        "REWARD_CREATED",
        "reward",
        newReward.id,
        `Added reward ${input.name} (${input.provider})`
      );
      pushToast({
        title: "Reward added",
        description: `${input.name} is now live in the catalog.`,
        variant: "success",
      });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const toggleProvider = useCallback(
    async (
      providerId: string,
      field: "is_active" | "maintenance_mode",
      value: boolean
    ) => {
      setProviders((prev) =>
        prev.map((p) => (p.id === providerId ? { ...p, [field]: value } : p))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("survey_providers")
          .update({ [field]: value })
          .eq("id", providerId);
      }
      appendAudit(
        "PROVIDER_UPDATED",
        "survey_provider",
        providerId,
        `Set ${field} = ${value}`
      );
      pushToast({ title: "Provider updated", variant: "success" });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const updateProviderCommission = useCallback(
    async (providerId: string, commissionPct: number) => {
      setProviders((prev) =>
        prev.map((p) =>
          p.id === providerId ? { ...p, commission_pct: commissionPct } : p
        )
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("survey_providers")
          .update({ commission_pct: commissionPct })
          .eq("id", providerId);
      }
      appendAudit(
        "PROVIDER_COMMISSION_UPDATED",
        "survey_provider",
        providerId,
        `Set user payout commission to ${commissionPct}%`
      );
      pushToast({ title: "Commission saved", variant: "success" });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const createPromoCode = useCallback(
    async (input: {
      code: string;
      bonus_cents: number;
      max_uses: number;
      expires_at: string | null;
    }) => {
      const cleanCode = input.code.trim().toUpperCase();
      const promo: PromoCode = {
        id: `promo-${Date.now()}`,
        code: cleanCode,
        bonus_cents: input.bonus_cents,
        max_uses: input.max_uses,
        uses_count: 0,
        expires_at: input.expires_at,
        is_active: true,
        created_at: new Date().toISOString(),
      };
      setPromoCodes((prev) => [promo, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("promo_codes").insert({
          code: cleanCode,
          bonus_cents: input.bonus_cents,
          max_uses: input.max_uses,
          expires_at: input.expires_at,
        });
      }
      appendAudit(
        "PROMO_CREATED",
        "promo_code",
        cleanCode,
        `Created ${cleanCode} ($${(input.bonus_cents / 100).toFixed(2)}, max ${input.max_uses} uses)`
      );
      pushToast({
        title: "Promo code created",
        description: `${cleanCode} is now active.`,
        variant: "success",
      });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const togglePromoCode = useCallback(
    async (promoId: string, active: boolean) => {
      setPromoCodes((prev) =>
        prev.map((p) => (p.id === promoId ? { ...p, is_active: active } : p))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("promo_codes")
          .update({ is_active: active })
          .eq("id", promoId);
      }
      appendAudit(
        "PROMO_TOGGLED",
        "promo_code",
        promoId,
        `Set promo active = ${active}`
      );
    },
    [appendAudit, isDemoMode]
  );

  const replyToTicket = useCallback(
    async (
      ticketId: string,
      message: string,
      senderRole: "admin" | "user" = "admin"
    ) => {
      const msg = {
        id: `msg-${Date.now()}`,
        ticket_id: ticketId,
        sender_id: profile.id,
        sender_role: senderRole,
        message,
        created_at: new Date().toISOString(),
      };
      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId
            ? {
                ...t,
                status:
                  senderRole === "admin" && t.status === "open"
                    ? "in_progress"
                    : t.status,
                messages: [...(t.messages ?? []), msg],
              }
            : t
        )
      );

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase.from("ticket_messages").insert({
          ticket_id: ticketId,
          sender_id: profile.id,
          sender_role: senderRole,
          message,
        });
      }

      if (senderRole === "admin") {
        appendAudit(
          "TICKET_REPLIED",
          "support_ticket",
          ticketId,
          `Replied: "${message.slice(0, 60)}"`
        );
      }
    },
    [appendAudit, isDemoMode, profile.id]
  );

  const updateTicketStatus = useCallback(
    async (ticketId: string, status: TicketStatus) => {
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, status } : t))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("support_tickets")
          .update({ status })
          .eq("id", ticketId);
      }
      appendAudit(
        "TICKET_STATUS_UPDATED",
        "support_ticket",
        ticketId,
        `Updated ticket status to ${status}`
      );
      pushToast({ title: `Ticket marked ${status}`, variant: "success" });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const createAnnouncement = useCallback(
    async (
      title: string,
      message: string,
      variant: Announcement["variant"]
    ) => {
      const ann: Announcement = {
        id: `ann-${Date.now()}`,
        title,
        message,
        variant,
        is_active: true,
        created_at: new Date().toISOString(),
      };
      setAnnouncements((prev) => [ann, ...prev]);

      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("announcements")
          .insert({ title, message, variant, is_active: true });
      }
      appendAudit("ANNOUNCEMENT_CREATED", "announcement", ann.id, title);
      pushToast({
        title: "Broadcast published",
        description: "Site-wide announcement is now live.",
        variant: "success",
      });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const toggleAnnouncement = useCallback(
    async (id: string, active: boolean) => {
      setAnnouncements((prev) =>
        prev.map((a) => (a.id === id ? { ...a, is_active: active } : a))
      );
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("announcements")
          .update({ is_active: active })
          .eq("id", id);
      }
      appendAudit(
        "ANNOUNCEMENT_TOGGLED",
        "announcement",
        id,
        `Set announcement active = ${active}`
      );
    },
    [appendAudit, isDemoMode]
  );

  const updatePlatformSettings = useCallback(
    async (updates: Partial<PlatformSettings>) => {
      setPlatformSettings((prev) => ({ ...prev, ...updates }));
      const supabase = createClient();
      if (supabase && !isDemoMode) {
        await supabase
          .from("platform_settings")
          .update(updates)
          .eq("id", 1);
      }
      appendAudit(
        "SETTINGS_UPDATED",
        "platform_settings",
        "1",
        `Updated platform settings: ${JSON.stringify(updates)}`
      );
      pushToast({ title: "Platform settings saved", variant: "success" });
    },
    [appendAudit, isDemoMode, pushToast]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      profile,
      isAuthenticated,
      isDemoMode,
      isLoading,
      surveys,
      rewards,
      completions,
      payouts,
      referrals,
      tickets,
      notifications,
      announcements,
      toasts,
      adminUsers,
      adminPayouts,
      loginLogs,
      adjustments,
      providers,
      promoCodes,
      platformSettings,
      auditLogs,
      pushToast,
      dismissToast,
      setLanguage,
      signInDemo,
      signInWithPassword,
      signUpWithPassword,
      signInWithOAuth,
      signOut,
      completeSurvey,
      requestPayout,
      claimReferralBonus,
      updateProfileSettings,
      submitSupportTicket,
      claimPlaytimeBonus,
      markAllNotificationsRead,
      updatePayoutStatus,
      sendUserNotification,
      toggleUserBan,
      adjustUserBalance,
      toggleRewardActive,
      updateRewardThreshold,
      addRewardItem,
      toggleProvider,
      updateProviderCommission,
      createPromoCode,
      togglePromoCode,
      replyToTicket,
      updateTicketStatus,
      createAnnouncement,
      toggleAnnouncement,
      updatePlatformSettings,
    }),
    [
      profile,
      isAuthenticated,
      isDemoMode,
      isLoading,
      surveys,
      rewards,
      completions,
      payouts,
      referrals,
      tickets,
      notifications,
      announcements,
      toasts,
      adminUsers,
      adminPayouts,
      loginLogs,
      adjustments,
      providers,
      promoCodes,
      platformSettings,
      auditLogs,
      pushToast,
      dismissToast,
      setLanguage,
      signInDemo,
      signInWithPassword,
      signUpWithPassword,
      signInWithOAuth,
      signOut,
      completeSurvey,
      requestPayout,
      claimReferralBonus,
      updateProfileSettings,
      submitSupportTicket,
      claimPlaytimeBonus,
      markAllNotificationsRead,
      updatePayoutStatus,
      sendUserNotification,
      toggleUserBan,
      adjustUserBalance,
      toggleRewardActive,
      updateRewardThreshold,
      addRewardItem,
      toggleProvider,
      updateProviderCommission,
      createPromoCode,
      togglePromoCode,
      replyToTicket,
      updateTicketStatus,
      createAnnouncement,
      toggleAnnouncement,
      updatePlatformSettings,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
