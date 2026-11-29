"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
  className?: string;
}

export function PearlPulseLogo({
  compact = false,
  dark = false,
  className,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] shadow-sm ring-1 ring-[#C5A059]/40">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rg-stem" x1="6" y1="4" x2="6" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#C5A059" />
            </linearGradient>
            <linearGradient id="rg-loop" x1="7" y1="5" x2="18" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6D2A2" />
              <stop offset="100%" stopColor="#C5A059" />
            </linearGradient>
          </defs>
          {/* Vertical stem */}
          <path
            d="M7 19.5V5.5C7 4.94772 7.44772 4.5 8 4.5H9.2V19.5C9.2 20.0523 8.75228 20.5 8.2 20.5H8C7.44772 20.5 7 20.0523 7 19.5Z"
            fill="url(#rg-stem)"
          />
          {/* Upper R loop */}
          <path
            d="M8.5 5.75H13.2C15.9614 5.75 18.2 7.76472 18.2 10.25C18.2 12.7353 15.9614 14.75 13.2 14.75H8.5"
            stroke="url(#rg-loop)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Diagonal R leg */}
          <path
            d="M12.6 14.5L17.6 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-outfit text-xl font-extrabold tracking-tight",
              dark ? "text-white" : "text-[#111827]"
            )}
          >
            rewardgrip<span className="text-[#C5A059]">.com</span>
          </span>
          <span
            className={cn(
              "hidden text-[10px] font-semibold uppercase tracking-[0.18em] sm:block",
              dark ? "text-[#E5E7EB]/70" : "text-[#4B5563]"
            )}
          >
            Rewards Studio
          </span>
        </span>
      )}
    </span>
  );
}
