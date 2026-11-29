"use client";

import { useState } from "react";
import { Globe, ShieldAlert, Wallet } from "lucide-react";
import { AdminStatusBadge, type AdminStatusType } from "@/components/admin/AdminIcons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { Profile } from "@/types/database";

export function User360Drawer({
  user,
  onClose,
}: {
  user: Profile | null;
  onClose: () => void;
}) {
  const { loginLogs, completions, adminPayouts, adjustments, referrals } =
    useAppState();
  const [tab, setTab] = useState<"overview" | "logins" | "surveys" | "tx">(
    "overview"
  );

  if (!user) return null;

  const userLogins = loginLogs.filter((l) => l.user_id === user.id);
  const userSurveys = completions.filter((c) => c.user_id === user.id);
  const userPayouts = adminPayouts.filter((p) => p.user_id === user.id);
  const userAdjustments = adjustments.filter((a) => a.user_id === user.id);
  const userReferrals = referrals.filter((r) => r.referrer_id === user.id);
  const totalWithdrawn = userPayouts
    .filter((p) => p.status === "approved" || p.status === "delivered")
    .reduce((acc, p) => acc + p.amount_cents, 0);

  return (
    <Dialog open={Boolean(user)} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2.5">
            <DialogTitle>{user.display_name}</DialogTitle>
            {user.is_banned ? (
              <AdminStatusBadge status="banned" />
            ) : user.is_vpn_flagged ? (
              <AdminStatusBadge status="flagged" />
            ) : (
              <AdminStatusBadge status="active" />
            )}
          </div>
          <DialogDescription>
            {user.email} · ID: {user.id.slice(0, 12)}… · Role: {user.role.toUpperCase()}
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as typeof tab)}
          className="mt-2"
        >
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="logins">
              Login History ({userLogins.length})
            </TabsTrigger>
            <TabsTrigger value="surveys">
              Surveys ({userSurveys.length})
            </TabsTrigger>
            <TabsTrigger value="tx">
              Transactions ({userPayouts.length + userAdjustments.length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="mt-4 max-h-[55vh] overflow-y-auto pr-1">
          {tab === "overview" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#E5E7EB] p-4">
                  <p className="text-xs text-[#4B5563]">Current Balance</p>
                  <p className="mt-1 font-outfit text-xl font-extrabold text-[#111827]">
                    {formatCurrency(user.balance_cents)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] p-4">
                  <p className="text-xs text-[#4B5563]">Lifetime Earned</p>
                  <p className="mt-1 font-outfit text-xl font-extrabold text-[#111827]">
                    {formatCurrency(user.lifetime_earned_cents)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] p-4">
                  <p className="text-xs text-[#4B5563]">Total Withdrawn</p>
                  <p className="mt-1 font-outfit text-xl font-extrabold text-[#111827]">
                    {formatCurrency(totalWithdrawn)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5E7EB] p-4">
                  <p className="text-xs text-[#4B5563]">Referrals</p>
                  <p className="mt-1 font-outfit text-xl font-extrabold text-[#111827]">
                    {userReferrals.length} ({user.invite_code})
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 text-sm">
                <p className="flex items-center gap-2 font-outfit font-bold text-[#111827]">
                  <ShieldAlert className="h-4 w-4 text-[#C5A059]" /> IP & Device
                  Risk Summary
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-[#4B5563] sm:grid-cols-3">
                  <span>Last IP: {user.last_ip ?? "—"}</span>
                  <span>
                    VPN / Proxy:{" "}
                    <strong className="text-[#111827]">
                      {user.is_vpn_flagged ? "Flagged" : "Clean"}
                    </strong>
                  </span>
                  <span>
                    Risk Score:{" "}
                    <strong className="text-[#111827]">
                      {user.risk_score ?? 0} / 100
                    </strong>
                  </span>
                </div>
                {user.ban_reason && (
                  <p className="mt-2 text-xs font-semibold text-red-700">
                    Ban Reason: {user.ban_reason}
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "logins" && (
            <div className="space-y-2.5">
              {userLogins.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#4B5563]">
                  No login logs recorded for this user.
                </p>
              ) : (
                userLogins.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] p-3.5 text-xs"
                  >
                    <div>
                      <p className="flex items-center gap-1.5 font-outfit text-sm font-bold text-[#111827]">
                        <Globe className="h-3.5 w-3.5 text-[#C5A059]" />
                        {log.ip_address} · {log.location}
                      </p>
                      <p className="mt-0.5 text-[#4B5563]">
                        {log.isp} · {log.user_agent}
                        {typeof log.latency_ms === "number"
                          ? ` · RTT ${log.latency_ms}ms`
                          : ""}
                        {typeof log.speed_mbps === "number" && log.speed_mbps > 0
                          ? ` · ${log.speed_mbps} Mbps`
                          : ""}
                      </p>
                      {log.fraud_reasons && log.fraud_reasons.length > 0 && (
                        <p className="mt-1 text-[11px] font-semibold text-amber-800">
                          {log.fraud_reasons.join(" · ")}
                        </p>
                      )}
                    </div>
                    <AdminStatusBadge
                      status={log.is_vpn ? "flagged" : "active"}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "surveys" && (
            <div className="space-y-2.5">
              {userSurveys.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#4B5563]">
                  No completed surveys logged yet.
                </p>
              ) : (
                userSurveys.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-outfit text-sm font-bold text-[#111827]">
                        {s.survey_title ?? "Survey"}
                      </p>
                      <p className="text-[#4B5563]">
                        {s.provider_name ?? "rewardgrip.com Panel"} ·{" "}
                        {new Date(s.completed_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="font-outfit text-sm font-extrabold text-emerald-700">
                      +{formatCurrency(s.payout_cents)}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "tx" && (
            <div className="space-y-2.5">
              {userAdjustments.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-xl border border-[#C5A059]/40 bg-[#FBF6EC]/60 p-3.5 text-xs"
                >
                  <div>
                    <p className="font-outfit text-sm font-bold text-[#111827]">
                      Manual Balance Adjustment
                    </p>
                    <p className="text-[#4B5563]">{a.reason}</p>
                  </div>
                  <span
                    className={`font-outfit text-sm font-extrabold ${
                      a.amount_cents >= 0 ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {a.amount_cents >= 0 ? "+" : "-"}
                    {formatCurrency(Math.abs(a.amount_cents))}
                  </span>
                </div>
              ))}
              {userPayouts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3.5 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Wallet className="h-4 w-4 text-[#C5A059]" />
                    <div>
                      <p className="font-outfit text-sm font-bold text-[#111827]">
                        {p.reward_name ?? "Cashout"} ({formatCurrency(p.amount_cents)})
                      </p>
                      <p className="text-[#4B5563]">
                        {p.admin_note ?? p.destination_email}
                      </p>
                    </div>
                  </div>
                  <AdminStatusBadge status={p.status as AdminStatusType} />
                </div>
              ))}
              {userPayouts.length === 0 && userAdjustments.length === 0 && (
                <p className="py-6 text-center text-sm text-[#4B5563]">
                  No cashouts or adjustments recorded.
                </p>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
