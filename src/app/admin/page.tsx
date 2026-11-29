"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Menu,
  ShieldAlert,
  X,
} from "lucide-react";
import { AdminNavIcon } from "@/components/admin/AdminIcons";
import { AnalyticsView } from "@/components/admin/AnalyticsView";
import { AnnouncementsAuditView } from "@/components/admin/AnnouncementsAuditView";
import { CashoutQueueView } from "@/components/admin/CashoutQueueView";
import { FraudCenterView } from "@/components/admin/FraudCenterView";
import { ProvidersReferralView } from "@/components/admin/ProvidersReferralView";
import { RewardsControlView } from "@/components/admin/RewardsControlView";
import { SupportTicketsView } from "@/components/admin/SupportTicketsView";
import { UsersView } from "@/components/admin/UsersView";
import { PearlPulseLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAppState } from "@/context/app-state-context";
import { cn } from "@/lib/utils";

type AdminTab =
  | "analytics"
  | "cashouts"
  | "users"
  | "fraud"
  | "rewards"
  | "providers"
  | "tickets"
  | "audit";

const NAV_ITEMS: {
  id: AdminTab;
  label: string;
  icon: AdminTab;
}[] = [
  { id: "analytics", label: "Executive Analytics", icon: "analytics" },
  { id: "cashouts", label: "Cashout Queue", icon: "cashouts" },
  { id: "users", label: "Users & Balances", icon: "users" },
  { id: "fraud", label: "Anti-Fraud & VPN", icon: "fraud" },
  { id: "rewards", label: "Rewards Catalog", icon: "rewards" },
  { id: "providers", label: "Providers & Promos", icon: "providers" },
  { id: "tickets", label: "Support Tickets", icon: "tickets" },
  { id: "audit", label: "Broadcasts & Audit", icon: "audit" },
];

export default function AdminPage() {
  const router = useRouter();
  const {
    profile,
    isAuthenticated,
    isLoading,
    adminPayouts,
    tickets,
    adminUsers,
    platformSettings,
    updatePlatformSettings,
  } = useAppState();
  const [activeTab, setActiveTab] = useState<AdminTab>("analytics");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/#auth-card");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white p-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="h-12 w-64 animate-pulse rounded-2xl bg-[#F1F5F9]" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-32 animate-pulse rounded-2xl bg-[#F1F5F9]"
              />
            ))}
          </div>
          <div className="h-80 animate-pulse rounded-3xl bg-[#F1F5F9]" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // Strict RBAC guard
  if (profile.role !== "admin") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <ShieldAlert className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-outfit text-3xl font-black text-[#111827]">
          Admin Access Required
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#4B5563]">
          Your account ({profile.email}) does not have the <code>admin</code>{" "}
          role. Assign <code>role = &apos;admin&apos;</code> in{" "}
          <code>public.profiles</code> to unlock this panel.
        </p>
        <Button asChild className="mt-6">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" /> Return to Dashboard
          </Link>
        </Button>
      </main>
    );
  }

  const pendingBadge = adminPayouts.filter(
    (p) => p.status === "pending" || p.status === "waiting"
  ).length;
  const openTicketsBadge = tickets.filter(
    (t) => t.status === "open" || t.status === "in_progress"
  ).length;
  const fraudBadge = adminUsers.filter((u) => u.is_vpn_flagged).length;

  const currentTitle =
    NAV_ITEMS.find((i) => i.id === activeTab)?.label ?? "Admin Panel";

  return (
    <div className="flex min-h-screen bg-white text-[#111827]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col justify-between border-r border-[#E5E7EB] bg-[#1E1B4B] text-white transition-all duration-300 lg:flex",
          collapsed ? "w-[82px]" : "w-[272px]"
        )}
      >
        <div className="p-4">
          <div className="flex items-center justify-between px-1 py-2">
            <Link href="/admin" aria-label="rewardgrip.com Admin">
              <PearlPulseLogo compact={collapsed} dark />
            </Link>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#E6D2A2] hover:bg-white/20 cursor-pointer"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="mt-8 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              const badge =
                item.id === "cashouts"
                  ? pendingBadge
                  : item.id === "tickets"
                    ? openTicketsBadge
                    : item.id === "fraud"
                      ? fraudBadge
                      : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all cursor-pointer",
                    active
                      ? "bg-white/12 text-white shadow-xs"
                      : "text-[#C4C2DB] hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <AdminNavIcon name={item.icon} active={active} />
                    {!collapsed && <span>{item.label}</span>}
                  </span>
                  {!collapsed && badge > 0 && (
                    <span className="rounded-full bg-[#C5A059] px-2 py-0.5 text-[10px] font-bold text-[#111827]">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4">
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-xs font-bold text-[#E6D2A2] transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            {!collapsed && <span>Back to Member App</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-50 bg-[#111827]/45 backdrop-blur-xs lg:hidden"
        />
      )}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full w-[280px] flex-col justify-between bg-[#1E1B4B] p-5 text-white transition-transform duration-300 lg:hidden",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div>
          <div className="flex items-center justify-between">
            <PearlPulseLogo dark />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-6 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold cursor-pointer",
                    active ? "bg-white/12 text-white" : "text-[#C4C2DB]"
                  )}
                >
                  <AdminNavIcon name={item.icon} active={active} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-xs font-bold text-[#E6D2A2]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Member App
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[71px] items-center justify-between border-b border-[#E5E7EB]/80 bg-white/85 px-4 backdrop-blur-lg sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7633]">
                rewardgrip.com Enterprise Admin
              </p>
              <h1 className="font-outfit text-xl font-extrabold text-[#111827]">
                {currentTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5">
              <span className="text-xs font-semibold text-[#111827]">
                Instant Demo
              </span>
              <Switch
                checked={platformSettings.demo_dashboard_enabled}
                onCheckedChange={(checked) =>
                  void updatePlatformSettings({
                    demo_dashboard_enabled: checked,
                  })
                }
                aria-label="Toggle Instant Demo Dashboard"
              />
              <span
                className={cn(
                  "text-[11px] font-bold uppercase",
                  platformSettings.demo_dashboard_enabled
                    ? "text-emerald-700"
                    : "text-rose-600"
                )}
              >
                {platformSettings.demo_dashboard_enabled ? "ON" : "OFF"}
              </span>
            </div>
            <span className="hidden rounded-full border border-[#C5A059]/40 bg-[#FBF6EC] px-3 py-1 text-xs font-bold text-[#8A6A28] sm:inline-flex">
              RBAC: {profile.role.toUpperCase()}
            </span>
            <Button asChild size="sm" variant="outline">
              <Link href="/dashboard">Member View</Link>
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] flex-1 p-4 sm:p-8">
          {activeTab === "analytics" && (
            <AnalyticsView onNavigate={(t) => setActiveTab(t)} />
          )}
          {activeTab === "cashouts" && <CashoutQueueView />}
          {activeTab === "users" && <UsersView />}
          {activeTab === "fraud" && <FraudCenterView />}
          {activeTab === "rewards" && <RewardsControlView />}
          {activeTab === "providers" && <ProvidersReferralView />}
          {activeTab === "tickets" && <SupportTicketsView />}
          {activeTab === "audit" && <AnnouncementsAuditView />}
        </main>
      </div>
    </div>
  );
}
