"use client";

import { useMemo } from "react";
import {
  Activity,
  ArrowUpRight,
  ClipboardCheck,
  DollarSign,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminIcons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";

const DAILY_METRICS = [
  { day: "Mon", revenue: 420, payouts: 280, users: 18 },
  { day: "Tue", revenue: 540, payouts: 340, users: 24 },
  { day: "Wed", revenue: 490, payouts: 310, users: 21 },
  { day: "Thu", revenue: 680, payouts: 430, users: 31 },
  { day: "Fri", revenue: 740, payouts: 470, users: 35 },
  { day: "Sat", revenue: 890, payouts: 560, users: 44 },
  { day: "Sun", revenue: 960, payouts: 610, users: 52 },
];

export function AnalyticsView({
  onNavigate,
}: {
  onNavigate: (tab: "cashouts" | "users" | "fraud" | "tickets") => void;
}) {
  const { adminUsers, adminPayouts, completions, loginLogs, tickets } =
    useAppState();

  const stats = useMemo(() => {
    const pendingOrWaiting = adminPayouts.filter(
      (p) => p.status === "pending" || p.status === "waiting"
    );
    const pendingValue = pendingOrWaiting.reduce(
      (acc, p) => acc + p.amount_cents,
      0
    );
    const totalPaidOut = adminPayouts
      .filter((p) => p.status === "approved" || p.status === "delivered")
      .reduce((acc, p) => acc + p.amount_cents, 0);
    const totalEarned = adminUsers.reduce(
      (acc, u) => acc + u.lifetime_earned_cents,
      0
    );
    const netProfit = Math.max(0, Math.round(totalEarned * 0.38));

    return {
      totalUsers: adminUsers.length,
      activeToday: Math.max(1, adminUsers.filter((u) => !u.is_banned).length),
      pendingCount: pendingOrWaiting.length,
      pendingValue,
      surveysCompleted: completions.length,
      totalPaidOut,
      netProfit,
      flaggedCount: adminUsers.filter((u) => u.is_vpn_flagged).length,
      openTickets: tickets.filter(
        (t) => t.status === "open" || t.status === "in_progress"
      ).length,
    };
  }, [adminPayouts, adminUsers, completions.length, tickets]);

  const maxRev = Math.max(...DAILY_METRICS.map((d) => d.revenue));

  return (
    <div className="space-y-6">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Card className="pp-shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Total Users
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
                <Users className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-outfit text-3xl font-black text-[#111827]">
              {stats.totalUsers}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              {stats.activeToday} active · {stats.flaggedCount} flagged
            </p>
          </CardContent>
        </Card>

        <Card className="pp-shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Active Today
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Activity className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-outfit text-3xl font-black text-[#111827]">
              {stats.activeToday}
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              {loginLogs.length} verified sessions
            </p>
          </CardContent>
        </Card>

        <button
          type="button"
          onClick={() => onNavigate("cashouts")}
          className="text-left cursor-pointer"
        >
          <Card className="h-full border-[#C5A059]/50 bg-[#FBF6EC]/50 pp-shadow-soft transition-colors hover:border-[#C5A059]">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8A6A28]">
                  Pending Cashouts
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#C5A059]">
                  <Wallet className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 font-outfit text-3xl font-black text-[#111827]">
                {stats.pendingCount}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#8A6A28]">
                {formatCurrency(stats.pendingValue)} queued{" "}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </p>
            </CardContent>
          </Card>
        </button>

        <Card className="pp-shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Surveys Completed
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
                <ClipboardCheck className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-outfit text-3xl font-black text-[#111827]">
              {stats.surveysCompleted}
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              Avg match score 79%
            </p>
          </CardContent>
        </Card>

        <Card className="pp-shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Net Margin vs Paid
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBF6EC] text-[#C5A059]">
                <DollarSign className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-outfit text-3xl font-black text-[#111827]">
              {formatCurrency(stats.netProfit)}
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              Paid out: {formatCurrency(stats.totalPaidOut)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily Earnings vs Payouts Chart */}
        <Card className="pp-shadow-soft lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Daily Revenue vs. User Payouts</CardTitle>
              <p className="text-xs text-[#4B5563]">
                7-day gross survey partner revenue compared to member cashouts
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[#1E1B4B]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1E1B4B]" />
                Revenue
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8A6A28]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C5A059]" />
                Payouts
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid h-56 grid-cols-7 items-end gap-3 border-b border-[#E5E7EB] pb-3">
              {DAILY_METRICS.map((d) => {
                const revH = Math.round((d.revenue / maxRev) * 100);
                const payH = Math.round((d.payouts / maxRev) * 100);
                return (
                  <div
                    key={d.day}
                    className="flex h-full flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end justify-center gap-1.5">
                      <div
                        title={`Revenue: $${d.revenue}`}
                        className="w-3.5 rounded-t-md bg-[#1E1B4B] transition-all sm:w-5"
                        style={{ height: `${revH}%` }}
                      />
                      <div
                        title={`Payouts: $${d.payouts}`}
                        className="w-3.5 rounded-t-md bg-[#C5A059] transition-all sm:w-5"
                        style={{ height: `${payH}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-7 text-center text-xs font-semibold text-[#4B5563]">
              {DAILY_METRICS.map((d) => (
                <span key={d.day}>{d.day}</span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Growth & Operational Queue */}
        <Card className="pp-shadow-soft lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#C5A059]" /> User Growth &
              Operations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <svg viewBox="0 0 280 90" className="h-24 w-full" aria-label="User growth trend">
              <defs>
                <linearGradient id="ugFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M10 74 L54 62 L98 66 L142 46 L186 38 L230 22 L270 12 L270 84 L10 84 Z"
                fill="url(#ugFill)"
              />
              <path
                d="M10 74 L54 62 L98 66 L142 46 L186 38 L230 22 L270 12"
                fill="none"
                stroke="#1E1B4B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="270" cy="12" r="4.5" fill="#C5A059" stroke="#FFFFFF" strokeWidth="1.5" />
            </svg>

            <div className="space-y-2.5 border-t border-[#E5E7EB] pt-4 text-sm">
              <button
                type="button"
                onClick={() => onNavigate("cashouts")}
                className="flex w-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <span className="font-semibold text-[#111827]">
                  Cashout Queue
                </span>
                <AdminStatusBadge status="pending" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("fraud")}
                className="flex w-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <span className="font-semibold text-[#111827]">
                  Risk / VPN Alerts ({stats.flaggedCount})
                </span>
                <AdminStatusBadge status="flagged" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("tickets")}
                className="flex w-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 transition-colors hover:border-[#C5A059] cursor-pointer"
              >
                <span className="font-semibold text-[#111827]">
                  Support Inbox ({stats.openTickets})
                </span>
                <AdminStatusBadge status="open" />
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
