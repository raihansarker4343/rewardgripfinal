"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Award,
  Bell,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  Flame,
  HelpCircle,
  Link2,
  LogOut,
  Megaphone,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { PearlPulseLogo } from "@/components/brand/logo";
import { EmptyArt, LevelArt } from "@/components/illustrations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/context/app-state-context";
import { cn, formatCurrency } from "@/lib/utils";

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Surveys", icon: ClipboardList },
  { href: "/cashout", label: "Cashout", icon: Wallet },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: HelpCircle },
];

const PLAYTIME_OFFERS = [
  { name: "Zen Tile Studio", rewardCents: 85, requirement: "Play 3 minutes" },
  { name: "Solitaire Pearl", rewardCents: 120, requirement: "Reach Level 2" },
  { name: "Word Atelier", rewardCents: 160, requirement: "Complete 5 puzzles" },
];

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Available Surveys",
  "/cashout": "Wallet & Cashout",
  "/settings": "Account Settings",
  "/help": "Help & Support",
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    profile,
    isAuthenticated,
    isLoading,
    isDemoMode,
    platformSettings,
    referrals,
    notifications,
    announcements,
    markAllNotificationsRead,
    claimReferralBonus,
    claimPlaytimeBonus,
    signOut,
    pushToast,
  } = useAppState();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [levelModalOpen, setLevelModalOpen] = useState(false);
  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [gamesModalOpen, setGamesModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/#auth-card");
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const bonusPerSurvey = (profile.level * 0.05).toFixed(2);
  const unclaimedReferrals = referrals.filter((r) => !r.claimed);
  const userNotifs = notifications.filter((n) => n.user_id === profile.id);
  const unreadNotifs = userNotifs.filter((n) => !n.is_read);
  const activeAnnouncement = announcements.find((a) => a.is_active);

  const effectiveInviteCode =
    profile.invite_code?.trim() ||
    (profile.id
      ? `RG${profile.id.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 6)}`
      : "RGMEMBER");

  const referralLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/?ref=${effectiveInviteCode}`
      : `https://rewardgrip.com/?ref=${effectiveInviteCode}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(effectiveInviteCode);
      setCopiedCode(true);
      pushToast({
        title: "Invite code copied",
        description: `Share ${effectiveInviteCode} for a 10% referral bonus.`,
        variant: "success",
      });
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      pushToast({ title: `Your code: ${effectiveInviteCode}` });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopiedLink(true);
      pushToast({
        title: "Referral link copied",
        description: "Share your link with friends to earn referral bonuses.",
        variant: "success",
      });
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      pushToast({ title: referralLink });
    }
  };

  const handleLogout = async () => {
    setSidebarOpen(false);
    await signOut();
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] lg:pl-[256px]">
        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[256px] lg:flex-col lg:justify-between border-r border-[#E6E4DD] bg-white p-5">
          <div className="space-y-6">
            <div className="h-10 w-36 animate-pulse rounded-xl bg-[#F1F0EB]" />
            <div className="space-y-2.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="h-10 w-full animate-pulse rounded-xl bg-[#F7F6F2]" />
              ))}
            </div>
          </div>
          <div className="h-24 w-full animate-pulse rounded-2xl bg-[#F7F6F2]" />
        </aside>
        <header className="h-16 border-b border-[#E6E4DD] bg-white">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[#F1F0EB] lg:hidden" />
              <div className="h-6 w-36 animate-pulse rounded-lg bg-[#F1F0EB]" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-24 animate-pulse rounded-xl bg-[#F1F0EB]" />
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[#F1F0EB]" />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1280px] space-y-6 px-4 pt-6 sm:px-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="h-36 animate-pulse rounded-2xl bg-white lg:col-span-7" />
            <div className="h-36 animate-pulse rounded-2xl bg-white lg:col-span-5" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        </main>
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (isDemoMode && !platformSettings.demo_dashboard_enabled) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6F2] px-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C5A059]/40 bg-[#FBF6EC] text-[#1E1B4B]">
          <ShieldCheck className="h-8 w-8 text-[#C5A059]" />
        </span>
        <h1 className="mt-5 font-outfit text-3xl font-black text-[#111827]">
          Instant Demo Dashboard Disabled
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#4B5563]">
          An administrator has turned off Instant Demo Dashboard access. Please
          sign in or create a registered account to continue.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={handleLogout}>Back to Sign In</Button>
          {profile.role === "admin" && (
            <Button asChild variant="outline">
              <Link href="/admin">Open Admin Panel</Link>
            </Button>
          )}
        </div>
      </main>
    );
  }

  const currentPageTitle = PAGE_TITLES[pathname] ?? "Dashboard";

  return (
    <div
      className={cn(
        "min-h-screen bg-[#F7F6F2] pb-24 text-[#111827] transition-[padding] duration-200 lg:pb-10",
        desktopCollapsed ? "lg:pl-[76px]" : "lg:pl-[256px]"
      )}
    >
      {/* Persistent One-Click Collapsible Desktop Left Sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:flex-col lg:justify-between border-r border-[#E6E4DD] bg-white transition-all duration-200",
          desktopCollapsed ? "lg:w-[76px] p-3" : "lg:w-[256px] p-5"
        )}
      >
        <div>
          <div
            className={cn(
              "flex items-center",
              desktopCollapsed ? "flex-col gap-3" : "justify-between px-1"
            )}
          >
            <Link href="/dashboard" aria-label="rewardgrip.com Dashboard">
              <PearlPulseLogo compact={desktopCollapsed} />
            </Link>
            <button
              type="button"
              onClick={() => setDesktopCollapsed((c) => !c)}
              aria-label={desktopCollapsed ? "Open sidebar" : "Close sidebar"}
              title={desktopCollapsed ? "Open sidebar" : "Close sidebar"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6E4DD] bg-[#F7F6F2] text-[#4B5563] transition-colors hover:border-[#C5A059] hover:text-[#111827] cursor-pointer"
            >
              {desktopCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav aria-label="Member navigation" className="mt-8 space-y-1.5">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={desktopCollapsed ? item.label : undefined}
                  className={cn(
                    "relative flex items-center rounded-xl py-2.5 font-outfit text-sm font-semibold transition-colors",
                    desktopCollapsed ? "justify-center px-2" : "gap-3 px-3.5",
                    active
                      ? "text-white"
                      : "text-[#4B5563] hover:bg-[#F7F6F2] hover:text-[#111827]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-sidebar-active"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#1E1B4B] shadow-xs"
                    />
                  )}
                  <Icon
                    className={cn(
                      "relative z-10 h-4 w-4 shrink-0",
                      active ? "text-[#C5A059]" : "text-[#6B7280]"
                    )}
                  />
                  {!desktopCollapsed && (
                    <span className="relative z-10">{item.label}</span>
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setInviteModalOpen(true)}
              title={desktopCollapsed ? "Invite Friends" : undefined}
              className={cn(
                "relative flex w-full items-center rounded-xl py-2.5 font-outfit text-sm font-semibold text-[#4B5563] transition-colors hover:bg-[#F7F6F2] hover:text-[#111827] cursor-pointer",
                desktopCollapsed
                  ? "justify-center px-2"
                  : "justify-between px-3.5"
              )}
            >
              <span className="flex items-center gap-3">
                <Users className="h-4 w-4 shrink-0 text-[#C5A059]" />
                {!desktopCollapsed && <span>Invite Friends</span>}
              </span>
              {!desktopCollapsed && unclaimedReferrals.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FBF6EC] px-1.5 font-tabular text-[11px] font-bold text-[#8A6A28] ring-1 ring-[#C5A059]/40">
                  {unclaimedReferrals.length}
                </span>
              )}
            </button>

            {profile.role === "admin" && (
              <Link
                href="/admin"
                title={desktopCollapsed ? "Admin Panel" : undefined}
                className={cn(
                  "mt-3 flex items-center rounded-xl border border-[#C5A059]/45 bg-[#FBF6EC] py-2.5 font-outfit text-sm font-bold text-[#1E1B4B] transition-colors hover:bg-[#F4E8CC]",
                  desktopCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
                )}
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C5A059]" />
                {!desktopCollapsed && <span>Admin Panel</span>}
              </Link>
            )}
          </nav>
        </div>

        <div className="space-y-3">
          {/* Compact Level & Streak Card in Sidebar */}
          {desktopCollapsed ? (
            <button
              type="button"
              onClick={() => setLevelModalOpen(true)}
              title={`Level ${profile.level} · ${profile.xp_points}% XP`}
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E4DD] bg-[#F7F6F2] text-[#C5A059] transition-colors hover:border-[#C5A059] cursor-pointer"
            >
              <Award className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setLevelModalOpen(true)}
              className="w-full rounded-2xl border border-[#E6E4DD] bg-[#F7F6F2] p-3.5 text-left transition-colors hover:border-[#C5A059] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-outfit text-xs font-bold text-[#111827]">
                  <Award className="h-3.5 w-3.5 text-[#C5A059]" />
                  Level {profile.level}
                </span>
                <span className="font-tabular text-[11px] font-semibold text-[#8A6A28]">
                  +${bonusPerSurvey}/survey
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E4DD]">
                <div
                  className="h-full rounded-full bg-[#C5A059] transition-all duration-500"
                  style={{ width: `${Math.max(6, profile.xp_points)}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between font-tabular text-[11px] text-[#4B5563]">
                <span>{profile.xp_points}% XP</span>
                <span>Streak {profile.streak_days}/6</span>
              </div>
            </button>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title={desktopCollapsed ? "Sign Out" : undefined}
            className={cn(
              "flex w-full items-center rounded-xl border border-[#E6E4DD] bg-white py-2.5 text-xs font-semibold text-[#4B5563] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer",
              desktopCollapsed ? "justify-center px-2" : "gap-2.5 px-3.5"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!desktopCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Slim Sticky Top Utility Header */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#E6E4DD] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-2 px-3.5 sm:px-6">
          {/* Left: Mobile Drawer Trigger + Logo (< lg) OR Sidebar Toggle + Page Title & Streak (lg+) */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6E4DD] bg-white text-[#111827] transition-colors hover:border-[#C5A059] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link
              href="/dashboard"
              aria-label="rewardgrip.com Dashboard"
              className="shrink-0 lg:hidden"
            >
              <PearlPulseLogo compact />
            </Link>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => setDesktopCollapsed((c) => !c)}
                aria-label={desktopCollapsed ? "Open sidebar" : "Close sidebar"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6E4DD] bg-white text-[#4B5563] transition-colors hover:border-[#C5A059] hover:text-[#111827] cursor-pointer"
              >
                {desktopCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>
              <h1 className="font-outfit text-lg font-extrabold tracking-tight text-[#111827]">
                {currentPageTitle}
              </h1>
              <button
                type="button"
                onClick={() => setStreakModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A059]/40 bg-[#FBF6EC] px-3 py-1 font-tabular text-xs font-bold text-[#8A6A28] transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5 text-[#C5A059]" />
                Day {profile.streak_days}/6 Streak
              </button>
            </div>
          </div>

          {/* Right: Admin (if admin, sm+) + Notifications + Signature Balance Pill + Avatar */}
          <div className="flex shrink-0 items-center gap-2">
            {profile.role === "admin" && (
              <Link
                href="/admin"
                className="hidden items-center gap-1.5 rounded-xl border border-[#C5A059]/60 bg-[#1E1B4B] px-3 py-2 text-xs font-bold text-[#E6D2A2] shadow-2xs transition-transform duration-200 hover:scale-[1.02] sm:inline-flex lg:hidden"
              >
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                Admin
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                setNotifModalOpen(true);
                void markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E4DD] bg-white text-[#111827] transition-colors hover:border-[#C5A059] cursor-pointer"
            >
              <Bell className="h-4 w-4 text-[#1E1B4B]" />
              {unreadNotifs.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C5A059] font-tabular text-[10px] font-bold text-[#111827]">
                  {unreadNotifs.length}
                </span>
              )}
            </button>

            <Link
              href="/cashout"
              className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[#E6E4DD] bg-white px-3.5 font-outfit font-tabular text-sm font-extrabold text-[#111827] pp-shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] sm:text-base"
            >
              <Wallet className="h-4 w-4 text-[#059669]" />
              <motion.span
                key={profile.balance_cents}
                initial={{ scale: 1.08, color: "#059669" }}
                animate={{ scale: 1, color: "#111827" }}
                transition={{ duration: 0.35 }}
              >
                {formatCurrency(profile.balance_cents)}
              </motion.span>
            </Link>

            {/* User Profile Dropdown Menu */}
            <div ref={profileMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                aria-label="User profile menu"
                aria-expanded={profileMenuOpen}
                className="flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E4DD] bg-white px-2 text-sm font-semibold text-[#111827] transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <Image
                  src="/images/avatar-1.svg"
                  alt={profile.display_name}
                  width={26}
                  height={26}
                  className="h-6.5 w-6.5 rounded-full border border-[#E6E4DD] object-cover"
                />
                <ChevronDown className="h-3.5 w-3.5 text-[#4B5563]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 z-50 mt-2 w-60 rounded-2xl border border-[#E6E4DD] bg-white p-2 shadow-xl">
                  <div className="border-b border-[#F1F0EB] px-3 py-2.5">
                    <p className="truncate font-outfit text-sm font-bold text-[#111827]">
                      {profile.display_name}
                    </p>
                    <p className="truncate text-xs text-[#4B5563]">
                      {profile.email}
                    </p>
                  </div>

                  <div className="space-y-0.5 py-1.5">
                    {profile.role === "admin" && (
                      <Link
                        href="/admin"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl bg-[#1E1B4B] px-3 py-2 text-xs font-bold text-[#E6D2A2] transition-colors hover:bg-[#2E296E]"
                      >
                        <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                        Admin Panel
                      </Link>
                    )}

                    <Link
                      href="/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F7F6F2]"
                    >
                      <Settings className="h-4 w-4 text-[#4B5563]" />
                      Account Settings
                    </Link>

                    <Link
                      href="/cashout"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F7F6F2]"
                    >
                      <Wallet className="h-4 w-4 text-[#4B5563]" />
                      Cashout & History
                    </Link>

                    <Link
                      href="/help"
                      onClick={() => setProfileMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F7F6F2]"
                    >
                      <HelpCircle className="h-4 w-4 text-[#4B5563]" />
                      Help & Support
                    </Link>
                  </div>

                  <div className="border-t border-[#F1F0EB] pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        void handleLogout();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-50 bg-[#111827]/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Mobile Off-Canvas Clean White Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full w-[280px] max-w-[85vw] flex-col justify-between border-r border-[#E6E4DD] bg-white p-6 text-[#111827] transition-all duration-300 ease-in-out lg:hidden",
          sidebarOpen
            ? "translate-x-0 shadow-2xl visible"
            : "-translate-x-full invisible shadow-none"
        )}
        aria-hidden={!sidebarOpen}
      >
        <div>
          <div className="flex items-center justify-between">
            <PearlPulseLogo />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F7F6F2] hover:text-[#111827] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 space-y-1.5">
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3.5 py-2.5 font-outfit text-base font-semibold transition-colors",
                    active
                      ? "bg-[#1E1B4B] text-white"
                      : "text-[#4B5563] hover:bg-[#F7F6F2] hover:text-[#111827]"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      active ? "text-[#C5A059]" : "text-[#6B7280]"
                    )}
                  />
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                setInviteModalOpen(true);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 font-outfit text-base font-semibold text-[#4B5563] transition-colors hover:bg-[#F7F6F2] hover:text-[#111827] cursor-pointer"
            >
              <Users className="h-5 w-5 text-[#C5A059]" />
              Invite Friends
            </button>

            {profile.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setSidebarOpen(false)}
                className="mt-2 flex items-center gap-3 rounded-xl border border-[#C5A059]/45 bg-[#FBF6EC] px-3.5 py-2.5 font-outfit text-base font-bold text-[#1E1B4B] transition-colors hover:bg-[#F4E8CC]"
              >
                <ShieldCheck className="h-5 w-5 text-[#C5A059]" />
                Admin Panel
              </Link>
            )}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2.5 rounded-xl border border-[#E6E4DD] bg-[#F7F6F2] px-4 py-3 font-outfit text-sm font-semibold text-[#111827] transition-colors hover:bg-red-50 hover:text-red-700 cursor-pointer"
        >
          <LogOut className="h-4 w-4 text-[#C5A059]" />
          Sign Out
        </button>
      </aside>

      {/* Main Page Content */}
      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-7">
        {activeAnnouncement && (
          <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#C5A059]/45 bg-white px-4 py-3 text-sm text-[#111827] pp-shadow-soft">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FBF6EC] text-[#C5A059]">
              <Megaphone className="h-4 w-4" />
            </span>
            <p className="font-medium">
              <span className="font-bold">{activeAnnouncement.title}:</span>{" "}
              <span className="text-[#4B5563]">{activeAnnouncement.message}</span>
            </p>
          </div>
        )}

        {profile.is_banned && (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            Account Suspended: {profile.ban_reason || "Earning and cashout features are currently disabled."}
          </div>
        )}

        {children}
      </main>

      {/* Mobile Bottom Tab Bar (Clean White Frosted Daylight Bar) */}
      <footer className="fixed bottom-0 left-0 z-40 grid w-full grid-cols-5 border-t border-[#E6E4DD] bg-white/95 py-2 backdrop-blur-xl lg:hidden">
        <Link
          href="/dashboard"
          className={cn(
            "flex flex-col items-center gap-1 py-0.5 text-[11px] transition-colors",
            pathname === "/dashboard"
              ? "font-bold text-[#1E1B4B]"
              : "font-medium text-[#6B7280]"
          )}
        >
          <ClipboardList
            className={cn(
              "h-5 w-5",
              pathname === "/dashboard" ? "text-[#1E1B4B]" : "text-[#6B7280]"
            )}
          />
          Surveys
        </Link>

        <button
          type="button"
          onClick={() => setInviteModalOpen(true)}
          className="relative flex flex-col items-center gap-1 py-0.5 text-[11px] font-medium text-[#6B7280] cursor-pointer"
        >
          <Users className="h-5 w-5 text-[#6B7280]" />
          Invite
          {unclaimedReferrals.length > 0 && (
            <span className="absolute top-0 right-4 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#C5A059] font-tabular text-[9px] font-bold text-[#111827]">
              {unclaimedReferrals.length}
            </span>
          )}
        </button>

        <Link
          href="/cashout"
          className={cn(
            "flex flex-col items-center gap-1 py-0.5 text-[11px] transition-colors",
            pathname === "/cashout"
              ? "font-bold text-[#1E1B4B]"
              : "font-medium text-[#6B7280]"
          )}
        >
          <Wallet
            className={cn(
              "h-5 w-5",
              pathname === "/cashout" ? "text-[#1E1B4B]" : "text-[#6B7280]"
            )}
          />
          Cashout
        </Link>

        <Link
          href="/settings"
          className={cn(
            "flex flex-col items-center gap-1 py-0.5 text-[11px] transition-colors",
            pathname === "/settings"
              ? "font-bold text-[#1E1B4B]"
              : "font-medium text-[#6B7280]"
          )}
        >
          <Settings
            className={cn(
              "h-5 w-5",
              pathname === "/settings" ? "text-[#1E1B4B]" : "text-[#6B7280]"
            )}
          />
          Settings
        </Link>

        <Link
          href="/help"
          className={cn(
            "flex flex-col items-center gap-1 py-0.5 text-[11px] transition-colors",
            pathname === "/help"
              ? "font-bold text-[#1E1B4B]"
              : "font-medium text-[#6B7280]"
          )}
        >
          <HelpCircle
            className={cn(
              "h-5 w-5",
              pathname === "/help" ? "text-[#1E1B4B]" : "text-[#6B7280]"
            )}
          />
          Help
        </Link>
      </footer>

      {/* Level Progress Modal */}
      <Dialog open={levelModalOpen} onOpenChange={setLevelModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Member Level {profile.level}</DialogTitle>
            <DialogDescription>
              Earn +25 XP per completed survey to unlock higher payout multipliers.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-center rounded-2xl bg-[#1E1B4B] py-4">
              <LevelArt className="h-32 w-40" title={`Level ${profile.level} badge`} />
            </div>
            <div className="rounded-2xl border border-[#E6E4DD] bg-[#F7F6F2] p-4">
              <div className="flex items-center justify-between font-tabular text-sm font-semibold">
                <span>Progress to Level {profile.level + 1}</span>
                <span className="text-[#1E1B4B]">{profile.xp_points} / 100 XP</span>
              </div>
              <Progress value={profile.xp_points} className="mt-3 h-2.5 bg-[#E6E4DD]" />
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-[#C5A059]/40 bg-[#FBF6EC] p-4">
              <div>
                <p className="text-xs font-semibold uppercase text-[#8A6A28]">
                  Current Level Perk
                </p>
                <p className="font-outfit font-tabular text-lg font-bold text-[#111827]">
                  +${bonusPerSurvey} Bonus / Survey
                </p>
              </div>
              <Badge tone="gold">
                <Sparkles className="h-3.5 w-3.5" /> Active
              </Badge>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 6-Day Welcome Bonus Streak Modal */}
      <Dialog open={streakModalOpen} onOpenChange={setStreakModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>6-Day Welcome Streak</DialogTitle>
            <DialogDescription>
              Complete at least one survey each day to fill your streak meter and unlock bonus cash.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Progress value={(profile.streak_days / 6) * 100} className="h-3" />
            <div className="grid grid-cols-6 gap-2">
              {[1, 2, 3, 4, 5, 6].map((day) => {
                const done = day <= profile.streak_days;
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex flex-col items-center rounded-xl border p-2.5 text-center",
                      done
                        ? "border-[#C5A059] bg-[#FBF6EC] text-[#111827]"
                        : "border-[#E5E7EB] bg-white text-[#6B7280]"
                    )}
                  >
                    <span className="text-[11px] font-bold">D{day}</span>
                    {done ? (
                      <Check className="mt-1 h-4 w-4 text-[#C5A059]" />
                    ) : (
                      <span className="mt-1 h-4 w-4 rounded-full border border-dashed border-[#D1D5DB]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Invite Friends Modal */}
      <Dialog open={inviteModalOpen} onOpenChange={setInviteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Friends & Earn 10%</DialogTitle>
            <DialogDescription>
              Share your code so friends receive a 10% boost on their first 10 surveys and you earn bonus commissions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6E4DD] bg-[#F7F6F2] p-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-[#4B5563]">
                    Your Invite Code
                  </p>
                  <p className="font-mono text-2xl font-black tracking-wider text-[#1E1B4B]">
                    {effectiveInviteCode}
                  </p>
                </div>
                <Button size="sm" variant="gold" onClick={handleCopyInvite}>
                  {copiedCode ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy Code
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6E4DD] bg-white p-3.5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-[#4B5563]">
                    Your Referral Link
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-[#1E1B4B]">
                    {referralLink}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={handleCopyLink}
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" /> Copy Link
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Invited Friends ({referrals.length})
              </p>
              {referrals.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E7EB] bg-white py-5 text-center">
                  <EmptyArt variant="inbox" className="mx-auto h-24 w-32" />
                  <p className="mt-2 text-xs text-[#4B5563]">
                    Share your code above to invite friends and earn 10% commission.
                  </p>
                </div>
              ) : (
                referrals.map((ref) => (
                <div
                  key={ref.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      {ref.referred_email}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      Commission: {formatCurrency(ref.bonus_cents)}
                    </p>
                  </div>
                  {ref.claimed ? (
                    <Badge tone="emerald">Claimed</Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => claimReferralBonus(ref.id)}
                    >
                      Claim Revenue
                    </Button>
                  )}
                </div>
              ))
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Playtime Games Modal */}
      <Dialog open={gamesModalOpen} onOpenChange={setGamesModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Playtime Partner Games</DialogTitle>
            <DialogDescription>
              Try featured mobile games and collect instant bonus rewards.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {PLAYTIME_OFFERS.map((offer) => (
              <div
                key={offer.name}
                className="flex items-center justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4"
              >
                <div>
                  <p className="font-outfit font-bold text-[#111827]">
                    {offer.name}
                  </p>
                  <p className="text-xs text-[#4B5563]">{offer.requirement}</p>
                </div>
                <Button
                  size="sm"
                  variant="gold"
                  onClick={() => {
                    void claimPlaytimeBonus(offer.name, offer.rewardCents);
                    setGamesModalOpen(false);
                  }}
                >
                  +{formatCurrency(offer.rewardCents)}
                </Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* In-App Notification Center Modal */}
      <Dialog open={notifModalOpen} onOpenChange={setNotifModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Notification Center</DialogTitle>
            <DialogDescription>
              Payout updates, admin messages, and account alerts.
            </DialogDescription>
          </DialogHeader>
          {userNotifs.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#4B5563]">
              You have no notifications yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {userNotifs.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-outfit text-sm font-bold text-[#111827]">
                      {n.title}
                    </p>
                    <Badge tone={n.type === "warning" ? "neutral" : "gold"}>
                      {n.type}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {n.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
