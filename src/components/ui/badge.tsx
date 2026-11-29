import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "indigo" | "gold" | "emerald";
}

const TONE_MAP = {
  neutral: "bg-[#F7F6F2] text-[#4B5563] border-[#E6E4DD]",
  indigo: "bg-[#1E1B4B] text-white border-[#1E1B4B]",
  gold: "bg-[#FBF6EC] text-[#8A6A28] border-[#C5A059]/40",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        TONE_MAP[tone],
        className
      )}
      {...props}
    />
  );
}
