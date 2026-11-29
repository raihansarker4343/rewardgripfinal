"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  History,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  EmptyArt,
  RewardArt,
  RewardItemBadge,
  SuccessArt,
} from "@/components/illustrations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { PayoutRequest, Reward, RewardCategory } from "@/types/database";

type FilterCategory = "all" | RewardCategory;

const FILTERS: { key: FilterCategory; label: string }[] = [
  { key: "all", label: "All Rewards" },
  { key: "cash", label: "Cash" },
  { key: "gift_cards", label: "Gift Cards" },
  { key: "credit_card", label: "Credit Card" },
  { key: "donations", label: "Donations" },
];

const STANDARD_GOAL_CENTS = 500;

export default function CashoutPage() {
  const { profile, rewards, payouts, completions, requestPayout } =
    useAppState();
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [denomination, setDenomination] = useState<number>(500);
  const [destEmail, setDestEmail] = useState(profile.email);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<PayoutRequest | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const visibleRewards = useMemo(() => {
    const activeOnly = rewards.filter((r) => r.is_active);
    return filter === "all"
      ? activeOnly
      : activeOnly.filter((r) => r.category === filter);
  }, [filter, rewards]);

  const totalWithdrawnCents = useMemo(
    () =>
      payouts
        .filter((p) => p.status !== "rejected" && p.status !== "failed")
        .reduce((sum, p) => sum + p.amount_cents, 0),
    [payouts]
  );

  const goalProgressPct = Math.min(
    100,
    Math.round((profile.balance_cents / STANDARD_GOAL_CENTS) * 100)
  );
  const remainingForGoalCents = Math.max(
    0,
    STANDARD_GOAL_CENTS - profile.balance_cents
  );

  const openRedeem = (reward: Reward) => {
    setSelectedReward(reward);
    setDenomination(reward.denominations_cents[0] ?? reward.min_cents);
    setDestEmail(profile.email);
    setErrorMsg(null);
  };

  const handleConfirmPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReward) return;
    setErrorMsg(null);
    setSubmitting(true);
    const { payout, error } = await requestPayout(
      selectedReward,
      denomination,
      destEmail.trim() || profile.email
    );
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setSelectedReward(null);
    if (payout) {
      setReceipt(payout);
    }
  };

  return (
    <div className="space-y-6">
      {/* Digital Wallet Split Summary Card */}
      <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E6E4DD] bg-white p-6 pp-shadow-soft sm:p-7 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#9A7633]">
                <Wallet className="h-3.5 w-3.5 text-[#C5A059]" />
                Digital Wallet
              </span>
              <Badge tone={remainingForGoalCents === 0 ? "emerald" : "gold"}>
                {remainingForGoalCents === 0
                  ? "Unlocked · Ready to withdraw"
                  : `${formatCurrency(remainingForGoalCents)} away from $5.00 Cashout`}
              </Badge>
            </div>

            <h1 className="mt-2 font-outfit font-tabular text-4xl font-black tracking-tight text-[#111827] sm:text-[44px]">
              {formatCurrency(profile.balance_cents)}
            </h1>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between font-tabular text-xs font-semibold text-[#4B5563]">
                <span>Standard Cashout Progress ($5.00 PayPal / Visa)</span>
                <span className="text-[#111827]">{goalProgressPct}%</span>
              </div>
              <Progress value={goalProgressPct} className="h-2 bg-[#F1F0EB]" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#F1F0EB] pt-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Lifetime Earned
              </p>
              <p className="mt-0.5 font-outfit font-tabular text-lg font-extrabold text-[#111827]">
                {formatCurrency(profile.lifetime_earned_cents)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Total Withdrawn
              </p>
              <p className="mt-0.5 font-outfit font-tabular text-lg font-extrabold text-[#059669]">
                {formatCurrency(totalWithdrawnCents)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Surveys Done
              </p>
              <p className="mt-0.5 font-outfit font-tabular text-lg font-extrabold text-[#111827]">
                {completions.length}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Digital Wallet Card Preview + History Trigger */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[#E6E4DD] bg-linear-to-br from-[#FAF9F6] via-white to-[#FBF6EC] p-5 pp-shadow-soft">
            <div className="flex items-center justify-between">
              <span className="font-outfit text-xs font-extrabold uppercase tracking-[0.14em] text-[#1E1B4B]">
                rewardgrip.com Pay
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <ShieldCheck className="h-3 w-3" /> Instant Payout
              </span>
            </div>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Account Holder
              </p>
              <p className="font-outfit text-base font-bold text-[#111827]">
                {profile.display_name}
              </p>
            </div>

            <div className="mt-4 flex items-end justify-between border-t border-[#E6E4DD]/80 pt-3.5">
              <div>
                <p className="text-[11px] font-semibold text-[#6B7280]">
                  Redeemable Now
                </p>
                <p className="font-mono font-tabular text-2xl font-bold text-[#1E1B4B]">
                  {formatCurrency(profile.balance_cents)}
                </p>
              </div>
              <div className="flex gap-1.5 font-tabular text-[11px] font-bold text-[#4B5563]">
                {["$5", "$10", "$25", "$50"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md border border-[#E6E4DD] bg-white px-2 py-0.5"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#4B5563]">
              <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
              Zero cashout fees on PayPal & Gift Cards
            </span>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0"
              onClick={() => setHistoryOpen(true)}
            >
              <History className="h-4 w-4 text-[#C5A059]" />
              History ({payouts.length})
            </Button>
          </div>
        </div>
      </div>

      {/* Category Filter Pills with Sliding Motion Indicator */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`relative rounded-full px-4 py-2 font-outfit text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "text-white"
                  : "border border-[#E6E4DD] bg-white text-[#4B5563] hover:border-[#C5A059] hover:text-[#111827]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cashout-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#1E1B4B] shadow-xs"
                />
              )}
              <span className="relative z-10">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleRewards.map((reward) => {
          const progressPct = Math.min(
            100,
            Math.round((profile.balance_cents / reward.min_cents) * 100)
          );
          const unlocked = profile.balance_cents >= reward.min_cents;

          return (
            <div
              key={reward.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white p-5 pp-shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E1B4B]/40 hover:pp-shadow-lift"
            >
              <div>
                <div className="relative h-36 overflow-hidden rounded-xl">
                  <RewardArt
                    category={reward.category}
                    color={reward.accent_color}
                    provider={reward.provider}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                    <div className="flex items-center justify-between">
                      <RewardItemBadge
                        provider={reward.provider}
                        category={reward.category}
                        className="h-9 w-9"
                      />
                      <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-0.5 font-tabular text-[10px] font-semibold backdrop-blur-md">
                        {reward.delivery_estimate}
                      </span>
                    </div>
                    <div className="max-w-[65%]">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#F3E3BC]">
                        {reward.provider}
                      </p>
                      <p className="font-outfit text-base leading-tight font-bold">
                        {reward.name}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between font-tabular text-xs text-[#4B5563]">
                  <span className="font-semibold text-[#111827]">
                    From {formatCurrency(reward.min_cents)}
                  </span>
                  <Badge tone={unlocked ? "emerald" : "neutral"}>
                    {unlocked ? "Ready to Cashout" : `${progressPct}% unlocked`}
                  </Badge>
                </div>
                <Progress value={progressPct} className="mt-2 h-1.5 bg-[#F1F0EB]" />
              </div>

              <Button
                className="mt-5 w-full"
                variant={unlocked ? "primary" : "outline"}
                onClick={() => openRedeem(reward)}
              >
                {unlocked ? (
                  <>
                    Cashout Now <ArrowUpRight className="h-4 w-4" />
                  </>
                ) : (
                  "View Options"
                )}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Inline Recent Payout Activity */}
      <div className="rounded-2xl border border-[#E6E4DD] bg-white p-6 pp-shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-outfit text-lg font-bold text-[#111827]">
              Recent Payout Activity
            </h2>
            <p className="text-xs text-[#4B5563]">
              Real-time status of your latest withdrawals and redemptions.
            </p>
          </div>
          {payouts.length > 0 && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setHistoryOpen(true)}
            >
              View All ({payouts.length})
            </Button>
          )}
        </div>

        {payouts.length === 0 ? (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E6E4DD] bg-[#F7F6F2]/70 py-8 text-center">
            <EmptyArt
              variant="wallet"
              className="mb-2 h-24 w-32"
              title="No payouts yet"
            />
            <p className="font-outfit text-sm font-bold text-[#111827]">
              No withdrawals yet
            </p>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Reach $1.00 for gift cards or $5.00 for PayPal Cash to make your
              first withdrawal.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[#F1F0EB]">
            {payouts.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-outfit text-sm font-bold text-[#111827]">
                      {p.reward_name ?? "Reward"}
                    </p>
                    <p className="truncate text-xs text-[#4B5563]">
                      {p.destination_email}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-outfit font-tabular text-sm font-extrabold text-[#111827]">
                    {formatCurrency(p.amount_cents)}
                  </p>
                  <Badge tone={p.status === "waiting" ? "gold" : "emerald"}>
                    {p.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Redeem Modal (#redeem-modal) */}
      <Dialog
        open={Boolean(selectedReward)}
        onOpenChange={() => setSelectedReward(null)}
      >
        <DialogContent>
          {selectedReward && (
            <>
              <DialogHeader>
                <DialogTitle>Redeem {selectedReward.name}</DialogTitle>
                <DialogDescription className="font-tabular">
                  Delivery estimate: {selectedReward.delivery_estimate}. Available
                  balance: {formatCurrency(profile.balance_cents)}.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleConfirmPayout} className="space-y-4">
                <div>
                  <Label>Select Denomination</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedReward.denominations_cents.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDenomination(amt)}
                        className={`rounded-xl border px-4 py-2 font-outfit font-tabular text-sm font-bold transition-all cursor-pointer ${
                          denomination === amt
                            ? "border-[#1E1B4B] bg-[#1E1B4B] text-white"
                            : "border-[#E6E4DD] bg-white text-[#111827] hover:border-[#C5A059]"
                        }`}
                      >
                        {formatCurrency(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="payout-email">Recipient Email</Label>
                  <Input
                    id="payout-email"
                    type="email"
                    value={destEmail}
                    onChange={(e) => setDestEmail(e.target.value)}
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-600">
                    {errorMsg}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedReward(null)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="gold"
                    disabled={submitting}
                    className="flex-1"
                  >
                    {submitting ? "Processing..." : "Confirm Cashout"}
                  </Button>
                </div>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Voucher Details / Receipt Modal (#voucher-details) */}
      <Dialog open={Boolean(receipt)} onOpenChange={() => setReceipt(null)}>
        <DialogContent>
          {receipt && (
            <div className="space-y-4 text-center">
              <SuccessArt className="mx-auto h-28 w-40" title="Payout delivered" />
              <DialogHeader>
                <DialogTitle>Payout Delivered!</DialogTitle>
                <DialogDescription className="font-tabular">
                  {formatCurrency(receipt.amount_cents)} · {receipt.reward_name}
                </DialogDescription>
              </DialogHeader>
              <Button className="w-full" onClick={() => setReceipt(null)}>
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Transaction History Modal (#transaction-history-modal) */}
      <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transaction History</DialogTitle>
            <DialogDescription>
              Your recent cashouts and reward payouts.
            </DialogDescription>
          </DialogHeader>
          {payouts.length === 0 ? (
            <div className="py-6 text-center">
              <EmptyArt
                variant="wallet"
                className="mx-auto mb-3 h-28 w-36"
                title="No payouts yet"
              />
              <p className="text-sm text-[#4B5563]">
                No payouts yet. Complete surveys to unlock your first cashout!
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {payouts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-[#E6E4DD] bg-white p-3.5"
                >
                  <div>
                    <p className="font-outfit text-sm font-bold text-[#111827]">
                      {p.reward_name ?? "Reward"}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      {p.destination_email}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-outfit font-tabular font-extrabold text-[#111827]">
                      {formatCurrency(p.amount_cents)}
                    </p>
                    <Badge tone={p.status === "waiting" ? "gold" : "emerald"}>
                      {p.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
