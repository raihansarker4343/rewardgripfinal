"use client";

import { useState } from "react";
import { Clock, Flame, Star } from "lucide-react";
import { SuccessArt } from "@/components/illustrations";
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
import { formatCurrency } from "@/lib/utils";
import type { Survey } from "@/types/database";

const SAMPLE_QUESTIONS = [
  {
    prompt: "How often do you evaluate new digital brands or services?",
    options: ["Weekly", "Monthly", "A few times a year", "Rarely"],
  },
  {
    prompt: "Which factor matters most when choosing a product?",
    options: [
      "Quality & craftsmanship",
      "Transparent pricing",
      "Fast delivery",
      "Peer reviews",
    ],
  },
  {
    prompt: "How likely are you to recommend brands with instant loyalty perks?",
    options: [
      "Very likely",
      "Somewhat likely",
      "Neutral",
      "Unlikely",
    ],
  },
];

interface SurveyModalProps {
  survey: Survey | null;
  onClose: () => void;
}

export function SurveyModal({ survey, onClose }: SurveyModalProps) {
  const { completeSurvey } = useAppState();
  const [stage, setStage] = useState<"preview" | "questions" | "complete">(
    "preview"
  );
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [userRating, setUserRating] = useState(5);
  const [saving, setSaving] = useState(false);

  const resetAndClose = () => {
    setStage("preview");
    setQIndex(0);
    setAnswers([]);
    setUserRating(5);
    onClose();
  };

  if (!survey) return null;

  const handleSelectOption = (option: string) => {
    const nextAnswers = [...answers];
    nextAnswers[qIndex] = option;
    setAnswers(nextAnswers);
  };

  const handleNextQuestion = () => {
    if (qIndex < SAMPLE_QUESTIONS.length - 1) {
      setQIndex((prev) => prev + 1);
    } else {
      setStage("complete");
    }
  };

  const handleFinish = async () => {
    setSaving(true);
    await completeSurvey(survey, userRating);
    setSaving(false);
    resetAndClose();
  };

  return (
    <Dialog open={Boolean(survey)} onOpenChange={resetAndClose}>
      <DialogContent>
        {stage === "preview" && (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Badge tone="gold">{survey.category}</Badge>
                <Badge tone="neutral">
                  <Flame className="h-3 w-3 text-[#C5A059]" /> {survey.match_score} Match
                </Badge>
              </div>
              <DialogTitle className="mt-2">{survey.title}</DialogTitle>
              <DialogDescription>{survey.description}</DialogDescription>
            </DialogHeader>

            <div className="my-4 grid grid-cols-3 gap-3 rounded-2xl border border-[#E6E4DD] bg-[#F7F6F2] p-4 text-center">
              <div>
                <p className="text-xs text-[#4B5563]">Reward</p>
                <p className="font-outfit font-tabular text-xl font-extrabold text-[#059669]">
                  {formatCurrency(survey.payout_cents)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4B5563]">Est. Time</p>
                <p className="flex items-center justify-center gap-1 font-outfit font-tabular text-xl font-extrabold text-[#111827]">
                  <Clock className="h-4 w-4 text-[#C5A059]" /> {survey.loi_minutes}m
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4B5563]">Rating</p>
                <p className="font-outfit font-tabular text-xl font-extrabold text-[#111827]">
                  {survey.rating.toFixed(1)} ★
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={resetAndClose} className="flex-1">
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => setStage("questions")}
                className="flex-1"
              >
                Start Survey
              </Button>
            </div>
          </>
        )}

        {stage === "questions" && (
          <div className="space-y-5">
            <DialogHeader>
              <DialogTitle className="text-lg">
                Question {qIndex + 1} of {SAMPLE_QUESTIONS.length}
              </DialogTitle>
              <DialogDescription>{survey.title}</DialogDescription>
            </DialogHeader>

            <Progress
              value={((qIndex + 1) / SAMPLE_QUESTIONS.length) * 100}
              className="h-2"
            />

            <p className="font-outfit text-base font-bold text-[#111827]">
              {SAMPLE_QUESTIONS[qIndex].prompt}
            </p>

            <div className="space-y-2.5">
              {SAMPLE_QUESTIONS[qIndex].options.map((option) => {
                const selected = answers[qIndex] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectOption(option)}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                      selected
                        ? "border-[#1E1B4B] bg-[#1E1B4B] text-white"
                        : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#C5A059]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <Button
              className="w-full"
              disabled={!answers[qIndex]}
              onClick={handleNextQuestion}
            >
              {qIndex < SAMPLE_QUESTIONS.length - 1
                ? "Next Question"
                : "Submit Responses"}
            </Button>
          </div>
        )}

        {stage === "complete" && (
          <div className="space-y-5 text-center">
            <SuccessArt className="mx-auto h-28 w-40" title="Survey completed" />

            <div>
              <h3 className="font-outfit text-2xl font-extrabold text-[#111827]">
                Survey Completed!
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                You earned{" "}
                <span className="font-bold text-[#111827]">
                  {formatCurrency(survey.payout_cents)}
                </span>{" "}
                and +25 XP.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563]">
                Rate this survey
              </p>
              <div className="mt-2.5 flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-7 w-7 ${
                        star <= userRating
                          ? "fill-[#C5A059] text-[#C5A059]"
                          : "text-[#D1D5DB]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="gold"
              className="w-full"
              disabled={saving}
              onClick={handleFinish}
            >
              {saving ? "Crediting..." : "Claim Reward & Continue"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
