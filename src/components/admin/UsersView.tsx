"use client";

import { useMemo, useState } from "react";
import { Ban, DollarSign, Eye, Search, ShieldCheck } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminIcons";
import { User360Drawer } from "@/components/admin/User360Drawer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { Profile } from "@/types/database";

type UserFilter = "all" | "active" | "banned" | "flagged";

export function UsersView() {
  const { adminUsers, toggleUserBan, adjustUserBalance } = useAppState();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<UserFilter>("all");
  const [inspectUser, setInspectUser] = useState<Profile | null>(null);
  const [banTarget, setBanTarget] = useState<Profile | null>(null);
  const [banReason, setBanReason] = useState("");
  const [balanceTarget, setBalanceTarget] = useState<Profile | null>(null);
  const [adjMode, setAdjMode] = useState<"add" | "deduct">("add");
  const [adjAmount, setAdjAmount] = useState("2.50");
  const [adjReason, setAdjReason] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminUsers.filter((u) => {
      if (filter === "active" && u.is_banned) return false;
      if (filter === "banned" && !u.is_banned) return false;
      if (filter === "flagged" && !u.is_vpn_flagged) return false;
      if (!q) return true;
      return (
        u.display_name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      );
    });
  }, [adminUsers, filter, query]);

  const handleConfirmBan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!banTarget) return;
    await toggleUserBan(banTarget.id, !banTarget.is_banned, banReason);
    setBanTarget(null);
    setBanReason("");
  };

  const handleConfirmBalance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!balanceTarget) return;
    const cents = Math.round(parseFloat(adjAmount || "0") * 100);
    if (!cents || Number.isNaN(cents)) return;
    const delta = adjMode === "add" ? cents : -cents;
    await adjustUserBalance(
      balanceTarget.id,
      delta,
      adjReason.trim() || "Manual admin balance adjustment"
    );
    setBalanceTarget(null);
    setAdjReason("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <Input
            placeholder="Search name, email, or user ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "active", "flagged", "banned"] as UserFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 font-outfit text-xs font-bold capitalize transition-all cursor-pointer ${
                filter === f
                  ? "bg-[#1E1B4B] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#C5A059]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <Card className="pp-shadow-soft">
        <CardHeader>
          <CardTitle>User Directory ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                  <th className="pb-3">User</th>
                  <th className="pb-3">Balance / Lifetime</th>
                  <th className="pb-3">Last IP & Risk</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-[#F8FAFC]/80">
                    <td className="py-3.5 pr-4">
                      <button
                        type="button"
                        onClick={() => setInspectUser(u)}
                        className="text-left cursor-pointer group"
                      >
                        <p className="font-outfit font-bold text-[#111827] group-hover:text-[#1E1B4B] group-hover:underline">
                          {u.display_name}{" "}
                          {u.role === "admin" && (
                            <span className="ml-1 rounded bg-[#1E1B4B] px-1.5 py-0.5 text-[10px] text-[#E6D2A2]">
                              ADMIN
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-[#4B5563]">{u.email}</p>
                      </button>
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-outfit font-extrabold text-[#111827]">
                        {formatCurrency(u.balance_cents)}
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        Earned: {formatCurrency(u.lifetime_earned_cents)}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-[#4B5563]">
                      <p>{u.last_ip ?? "—"}</p>
                      <p>Risk score: {u.risk_score ?? 0}/100</p>
                    </td>
                    <td className="py-3.5 pr-4">
                      {u.is_banned ? (
                        <AdminStatusBadge status="banned" />
                      ) : u.is_vpn_flagged ? (
                        <AdminStatusBadge status="flagged" />
                      ) : (
                        <AdminStatusBadge status="active" />
                      )}
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setInspectUser(u)}
                          className="h-8 px-2.5"
                        >
                          <Eye className="h-3.5 w-3.5" /> 360°
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setBalanceTarget(u);
                            setAdjMode("add");
                          }}
                          className="h-8 px-2.5"
                        >
                          <DollarSign className="h-3.5 w-3.5 text-[#C5A059]" />
                          Adjust
                        </Button>
                        <Button
                          size="sm"
                          variant={u.is_banned ? "outline" : "danger"}
                          onClick={() => {
                            setBanTarget(u);
                            setBanReason(u.ban_reason ?? "");
                          }}
                          className="h-8 px-2.5"
                        >
                          {u.is_banned ? (
                            <>
                              <ShieldCheck className="h-3.5 w-3.5" /> Unban
                            </>
                          ) : (
                            <>
                              <Ban className="h-3.5 w-3.5" /> Ban
                            </>
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* User 360° Profile Drawer */}
      <User360Drawer user={inspectUser} onClose={() => setInspectUser(null)} />

      {/* Ban / Unban Confirmation Modal */}
      <Dialog open={Boolean(banTarget)} onOpenChange={() => setBanTarget(null)}>
        <DialogContent>
          {banTarget && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {banTarget.is_banned ? "Unban Member" : "Ban Member"}
                </DialogTitle>
                <DialogDescription>
                  {banTarget.display_name} ({banTarget.email})
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleConfirmBan} className="space-y-4">
                {!banTarget.is_banned && (
                  <div className="space-y-1.5">
                    <Label htmlFor="ban-reason">Ban Reason</Label>
                    <Input
                      id="ban-reason"
                      placeholder="e.g., VPN abuse or automated survey bot"
                      value={banReason}
                      onChange={(e) => setBanReason(e.target.value)}
                    />
                  </div>
                )}
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setBanTarget(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant={banTarget.is_banned ? "primary" : "danger"}
                    className="flex-1"
                  >
                    {banTarget.is_banned ? "Confirm Unban" : "Confirm Ban"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Manual Balance Adjustment Modal */}
      <Dialog
        open={Boolean(balanceTarget)}
        onOpenChange={() => setBalanceTarget(null)}
      >
        <DialogContent>
          {balanceTarget && (
            <>
              <DialogHeader>
                <DialogTitle>Adjust Member Balance</DialogTitle>
                <DialogDescription>
                  {balanceTarget.display_name} · Current:{" "}
                  {formatCurrency(balanceTarget.balance_cents)}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleConfirmBalance} className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAdjMode("add")}
                    className={`h-10 rounded-xl border font-outfit text-sm font-bold cursor-pointer ${
                      adjMode === "add"
                        ? "border-[#1E1B4B] bg-[#1E1B4B] text-white"
                        : "border-[#E5E7EB] bg-white text-[#4B5563]"
                    }`}
                  >
                    + Add Credit
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjMode("deduct")}
                    className={`h-10 rounded-xl border font-outfit text-sm font-bold cursor-pointer ${
                      adjMode === "deduct"
                        ? "border-red-600 bg-red-600 text-white"
                        : "border-[#E5E7EB] bg-white text-[#4B5563]"
                    }`}
                  >
                    - Deduct Clawback
                  </button>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="adj-amount">Amount (USD)</Label>
                  <Input
                    id="adj-amount"
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={adjAmount}
                    onChange={(e) => setAdjAmount(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="adj-reason">Audit Reason</Label>
                  <Input
                    id="adj-reason"
                    placeholder="e.g., Missing survey credit #4421"
                    value={adjReason}
                    onChange={(e) => setAdjReason(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Apply & Log Adjustment
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
