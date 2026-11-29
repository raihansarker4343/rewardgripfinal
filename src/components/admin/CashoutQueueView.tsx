"use client";

import { useMemo, useState } from "react";
import { BellRing, Check, Clock, ShieldAlert, X } from "lucide-react";
import {
  AdminEmptyStateArt,
  AdminStatusBadge,
  type AdminStatusType,
} from "@/components/admin/AdminIcons";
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
import type { PayoutRequest, PayoutStatus } from "@/types/database";

type QueueFilter = "all" | "pending" | "waiting" | "approved" | "rejected";

const FILTER_TABS: { key: QueueFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "waiting", label: "Waiting (On Hold)" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected / Cancelled" },
];

export function CashoutQueueView() {
  const {
    adminPayouts,
    platformSettings,
    updatePayoutStatus,
    updatePlatformSettings,
    sendUserNotification,
  } = useAppState();

  const [filter, setFilter] = useState<QueueFilter>("all");
  const [thresholdInput, setThresholdInput] = useState(
    (platformSettings.auto_hold_threshold_cents / 100).toFixed(2)
  );
  const [notifyTarget, setNotifyTarget] = useState<{
    payout: PayoutRequest;
    nextStatus: PayoutStatus | null;
  } | null>(null);
  const [messageText, setMessageText] = useState("");

  const filtered = useMemo(() => {
    if (filter === "all") return adminPayouts;
    if (filter === "approved") {
      return adminPayouts.filter(
        (p) => p.status === "approved" || p.status === "delivered"
      );
    }
    if (filter === "rejected") {
      return adminPayouts.filter(
        (p) => p.status === "rejected" || p.status === "failed"
      );
    }
    return adminPayouts.filter((p) => p.status === filter);
  }, [adminPayouts, filter]);

  const handleSaveThreshold = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Math.round(parseFloat(thresholdInput || "25") * 100);
    if (Number.isNaN(parsed) || parsed < 100) return;
    await updatePlatformSettings({ auto_hold_threshold_cents: parsed });
  };

  const openActionModal = (
    payout: PayoutRequest,
    nextStatus: PayoutStatus | null
  ) => {
    setNotifyTarget({ payout, nextStatus });
    if (nextStatus === "approved") {
      setMessageText(
        `Your ${formatCurrency(payout.amount_cents)} ${payout.reward_name ?? "reward"} has been approved. Transaction Ref: TXN-${payout.id.slice(-6).toUpperCase()}.`
      );
    } else if (nextStatus === "waiting") {
      setMessageText(
        `Your ${formatCurrency(payout.amount_cents)} request is currently on hold for standard security verification.`
      );
    } else if (nextStatus === "rejected") {
      setMessageText(
        `Your ${formatCurrency(payout.amount_cents)} cashout was cancelled and refunded to your balance.`
      );
    } else {
      setMessageText("");
    }
  };

  const handleConfirmNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyTarget) return;
    if (notifyTarget.nextStatus) {
      await updatePayoutStatus(
        notifyTarget.payout.id,
        notifyTarget.nextStatus,
        messageText.trim() || undefined
      );
    } else if (messageText.trim()) {
      await sendUserNotification(
        notifyTarget.payout.user_id,
        `Payment Update (${notifyTarget.payout.reward_name ?? "Cashout"})`,
        messageText.trim(),
        "payout"
      );
    }
    setNotifyTarget(null);
    setMessageText("");
  };

  return (
    <div className="space-y-6">
      {/* Auto-Hold Threshold Bar */}
      <Card className="pp-shadow-soft">
        <CardContent className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF6EC] text-[#C5A059]">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <p className="font-outfit text-sm font-bold text-[#111827]">
                Auto-Hold High-Value Threshold
              </p>
              <p className="text-xs text-[#4B5563]">
                New cashouts at or above this amount automatically enter{" "}
                <strong>Waiting</strong> status for manual review.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSaveThreshold}
            className="flex items-center gap-2"
          >
            <div className="relative w-32">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm font-bold text-[#4B5563]">
                $
              </span>
              <Input
                type="number"
                step="0.5"
                min="1"
                value={thresholdInput}
                onChange={(e) => setThresholdInput(e.target.value)}
                className="h-10 pl-7 font-outfit font-bold"
              />
            </div>
            <Button type="submit" size="sm">
              Save Rule
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-full px-4 py-2 font-outfit text-xs font-bold transition-all cursor-pointer ${
              filter === t.key
                ? "bg-[#1E1B4B] text-white shadow-xs"
                : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#C5A059]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Unified Cashout Queue Table */}
      <Card className="pp-shadow-soft">
        <CardHeader>
          <CardTitle>Cashout Queue ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="py-10 text-center">
              <AdminEmptyStateArt variant="queue" className="mx-auto" />
              <p className="mt-2 text-sm font-semibold text-[#111827]">
                No requests in this status
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    <th className="pb-3">Member</th>
                    <th className="pb-3">Reward & Destination</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Admin Note</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F8FAFC]/80">
                      <td className="py-3.5 pr-4">
                        <p className="font-outfit font-bold text-[#111827]">
                          {p.user_name ?? "Member"}
                        </p>
                        <p className="text-xs text-[#4B5563]">
                          {p.user_email ?? p.destination_email}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-[#111827]">
                          {p.reward_name ?? "Reward"}
                        </p>
                        <p className="text-xs text-[#6B7280]">
                          {p.destination_email}
                          {p.voucher_code ? ` · ${p.voucher_code}` : ""}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 font-outfit text-base font-extrabold text-[#111827]">
                        {formatCurrency(p.amount_cents)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <AdminStatusBadge status={p.status as AdminStatusType} />
                      </td>
                      <td className="max-w-[200px] py-3.5 pr-4 text-xs text-[#4B5563]">
                        <span className="line-clamp-2">
                          {p.admin_note ?? "—"}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            title="Approve"
                            onClick={() => openActionModal(p, "approved")}
                            className="h-8 px-2.5 text-emerald-700 hover:border-emerald-400"
                          >
                            <Check className="h-3.5 w-3.5" /> Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            title="Place in Waiting"
                            onClick={() => openActionModal(p, "waiting")}
                            className="h-8 px-2.5 text-[#1E1B4B]"
                          >
                            <Clock className="h-3.5 w-3.5" /> Wait
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            title="Reject & Refund"
                            onClick={() => openActionModal(p, "rejected")}
                            className="h-8 px-2.5 text-red-700 hover:border-red-300"
                          >
                            <X className="h-3.5 w-3.5" /> Reject
                          </Button>
                          <Button
                            size="sm"
                            variant="subtle"
                            title="Notify User"
                            onClick={() => openActionModal(p, null)}
                            className="h-8 px-2.5"
                          >
                            <BellRing className="h-3.5 w-3.5 text-[#C5A059]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Custom Payment Notification Modal */}
      <Dialog
        open={Boolean(notifyTarget)}
        onOpenChange={() => setNotifyTarget(null)}
      >
        <DialogContent>
          {notifyTarget && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {notifyTarget.nextStatus
                    ? `Confirm ${notifyTarget.nextStatus.toUpperCase()} & Notify User`
                    : "Send Custom Payment Notification"}
                </DialogTitle>
                <DialogDescription>
                  {formatCurrency(notifyTarget.payout.amount_cents)} ·{" "}
                  {notifyTarget.payout.reward_name} for{" "}
                  {notifyTarget.payout.destination_email}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleConfirmNotify} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="payment-notif-msg">
                    In-App Notification Message (Optional for status changes)
                  </Label>
                  <textarea
                    id="payment-notif-msg"
                    rows={4}
                    placeholder="Write transaction ID, delay reason, or rejection explanation..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm text-[#111827] focus:border-[#1E1B4B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/30"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setNotifyTarget(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" className="flex-1">
                    {notifyTarget.nextStatus
                      ? `Confirm ${notifyTarget.nextStatus}`
                      : "Send Notification"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
