"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Clock,
  ShieldAlert,
  Star,
} from "lucide-react";
import { SurveyModal } from "@/components/app/survey-modal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppState } from "@/context/app-state-context";
import type { Survey } from "@/types/database";

type SortMode = "best" | "fastest";

export default function DashboardPage() {
  const {
    profile,
    surveys,
    completions,
    loginLogs,
    updateProfileSettings,
    pushToast,
  } = useAppState();
  const [sortBy, setSortBy] = useState<SortMode>("best");
  const [activeSurvey, setActiveSurvey] = useState<Survey | null>(null);
  const [vpnWarningDismissed, setVpnWarningDismissed] = useState(false);

  const latestUserLog = useMemo(
    () => loginLogs.find((log) => log.user_id === profile.id),
    [loginLogs, profile.id]
  );

  const isVpnWarningTriggered =
    Boolean(profile.is_vpn_flagged) || latestUserLog?.status === "flagged";

  const showVpnWarningPopup = isVpnWarningTriggered && !vpnWarningDismissed;

  const isSecurityBlocked =
    profile.is_banned ||
    Boolean(profile.is_vpn_flagged) ||
    (profile.risk_score ?? 0) >= 75;

  const handleOpenSurvey = (survey: Survey) => {
    if (isSecurityBlocked) {
      pushToast({
        title: "Surveys Temporarily Restricted",
        description:
          "Disable VPN/Proxy routing or contact support to resolve your security flag.",
        variant: "error",
      });
      return;
    }
    setActiveSurvey(survey);
  };

  const completedIds = useMemo(
    () => new Set(completions.map((c) => c.survey_id)),
    [completions]
  );

  const availableSurveys = useMemo(() => {
    const remaining = surveys.filter((s) => !completedIds.has(s.id));
    const list = remaining.length > 0 ? remaining : surveys;
    return [...list].sort((a, b) =>
      sortBy === "fastest"
        ? a.loi_minutes - b.loi_minutes
        : b.match_score - a.match_score
    );
  }, [completedIds, sortBy, surveys]);

  return (
    <div className="space-y-6">
      {/* Prime Opinion–Style Featured Survey Header & Fastest/Best Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-outfit text-2xl font-extrabold tracking-tight text-[#111827]">
          Featured Survey
        </h2>

        <div className="inline-flex rounded-full border border-[#E6E4DD] bg-[#F1F0EB] p-1">
          {(
            [
              { id: "fastest", label: "Fastest" },
              { id: "best", label: "Best" },
            ] as const
          ).map(({ id, label }) => {
            const active = sortBy === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSortBy(id)}
                className={`relative rounded-full px-5 py-1.5 font-outfit text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "text-[#111827]"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dashboard-sort-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prime Opinion–Style 4-Column Compact Survey Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {availableSurveys.map((survey, idx) => {
          const filledStars =
            survey.review_count > 0 ? Math.round(survey.rating) : 0;

          return (
            <motion.button
              key={survey.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.02 }}
              onClick={() => handleOpenSurvey(survey)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E4DD] bg-white p-5 text-left pp-shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E1B4B]/50 hover:pp-shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]/60 cursor-pointer"
            >
              {/* Top-Right Match Score Corner Badge */}
              <span className="absolute top-0 right-0 rounded-bl-xl bg-[#1E1B4B] px-3 py-1 font-outfit font-tabular text-xs font-extrabold text-white">
                {survey.match_score}
              </span>

              <div>
                {/* Duration */}
                <p className="flex items-center gap-1.5 font-tabular text-xs font-semibold text-[#4B5563]">
                  <Clock className="h-3.5 w-3.5 text-[#1E1B4B]" />
                  {survey.loi_minutes} Min
                </p>

                {/* Bold Payout */}
                <p className="mt-3 font-outfit font-tabular text-[28px] leading-none font-extrabold tracking-tight text-[#111827]">
                  {(survey.payout_cents / 100).toFixed(2)} $
                </p>

                {/* 5-Star Rating Row */}
                <div className="mt-3 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={
                        starIdx < filledStars
                          ? "h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
                          : "h-4 w-4 fill-[#D1D5DB] text-[#D1D5DB]"
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Footer: Reviews Count + Arrow */}
              <div className="mt-4 flex items-center justify-between">
                <span className="font-tabular text-xs font-medium text-[#4B5563]">
                  {survey.review_count} Reviews
                </span>
                <ArrowRight className="h-4 w-4 text-[#111827] transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Push Notification Opt-in Banner */}
      {!profile.push_opt_in && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E6E4DD] bg-white p-5 pp-shadow-soft sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] text-[#C5A059]">
              <Bell className="h-5 w-5" />
            </span>
            <div>
              <p className="font-outfit font-bold text-[#111827]">
                Get Instant High-Payout Alerts
              </p>
              <p className="text-xs text-[#4B5563]">
                Receive a notification whenever a $3.00+ survey matches your profile.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => updateProfileSettings({ push_opt_in: true })}
          >
            Enable Alerts
          </Button>
        </div>
      )}

      <SurveyModal
        survey={activeSurvey}
        onClose={() => setActiveSurvey(null)}
      />

      <Dialog
        open={showVpnWarningPopup}
        onOpenChange={(open) => {
          if (!open) setVpnWarningDismissed(true);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <DialogTitle className="text-xl text-[#111827]">
              Security Notice
            </DialogTitle>
            <DialogDescription className="pt-1 text-base font-semibold text-rose-700">
              You are using a VPN or residential proxy
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-[#4B5563]">
            Please disable any VPN, residential proxy, or anonymizer on your
            network to continue taking surveys and receiving payouts without
            interruption.
          </p>
          <div className="mt-4 flex justify-end">
            <Button
              variant="primary"
              onClick={() => setVpnWarningDismissed(true)}
            >
              I Understand
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
