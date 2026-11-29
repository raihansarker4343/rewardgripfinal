"use client";

import { CheckCircle2, Info, X, AlertCircle } from "lucide-react";
import { useAppState } from "@/context/app-state-context";
import { cn } from "@/lib/utils";

export function Toaster() {
  const { toasts, dismissToast } = useAppState();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-5 left-5 z-[9999] flex w-[340px] max-w-[calc(100vw-2.5rem)] flex-col gap-2.5"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "flex items-start gap-3 rounded-r-xl border border-[#E5E7EB] border-l-4 bg-white p-4 shadow-lg transition-all",
            toast.variant === "success" && "border-l-[#C5A059]",
            toast.variant === "error" && "border-l-red-600",
            (!toast.variant || toast.variant === "default") &&
              "border-l-[#1E1B4B]"
          )}
        >
          {toast.variant === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
          ) : toast.variant === "error" ? (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          ) : (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E1B4B]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#111827]">
              {toast.title}
            </p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-[#4B5563]">
                {toast.description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="text-[#6B7280] hover:text-[#111827] cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
