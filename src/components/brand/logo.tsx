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
  if (compact) {
    return (
      <span className={cn("inline-flex items-center select-none", className)}>
        <svg
          viewBox="0 0 80 82"
          fill="none"
          aria-label="RewardGrip"
          className="h-8 w-auto"
        >
          <circle cx="42" cy="24" r="16.5" stroke="#C5A059" strokeWidth="2.8" />
          <path
            d="M42 13.5V34.5M46.8 18.8C46.8 16.7 44.7 15.5 42 15.5C39.2 15.5 37.3 16.8 37.3 18.8C37.3 20.9 39.2 21.8 42 22.5C44.8 23.2 46.9 24.2 46.9 26.5C46.9 28.7 44.8 30.1 42 30.1C39 30.1 37 28.7 36.8 26.5"
            stroke="#C5A059"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 52.5C15.5 47.8 21.8 47.8 26.2 50.6L35.5 55.6C39.2 57.5 43.8 57.2 47.5 54.8L60.2 46.8C63.2 44.9 67.2 45.6 69.2 48.3C71 50.8 70.3 54.3 67.6 56.2L49.5 68.5C44.2 72 37.4 72.4 31.8 69.5L13.5 59.8C10.8 58.3 10.1 55 12 52.5Z"
            stroke="#C5A059"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  if (dark) {
    return (
      <span className={cn("inline-flex items-center select-none", className)}>
        <svg
          viewBox="9 6 302 68"
          fill="none"
          role="img"
          aria-label="RewardGrip Rewards Studio"
          className="h-11 w-auto md:h-12"
        >
          <circle cx="42" cy="24" r="16.5" stroke="#C5A059" strokeWidth="2.6" />
          <path
            d="M42 13.5V34.5M46.8 18.8C46.8 16.7 44.7 15.5 42 15.5C39.2 15.5 37.3 16.8 37.3 18.8C37.3 20.9 39.2 21.8 42 22.5C44.8 23.2 46.9 24.2 46.9 26.5C46.9 28.7 44.8 30.1 42 30.1C39 30.1 37 28.7 36.8 26.5"
            stroke="#C5A059"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 52.5C15.5 47.8 21.8 47.8 26.2 50.6L35.5 55.6C39.2 57.5 43.8 57.2 47.5 54.8L60.2 46.8C63.2 44.9 67.2 45.6 69.2 48.3C71 50.8 70.3 54.3 67.6 56.2L49.5 68.5C44.2 72 37.4 72.4 31.8 69.5L13.5 59.8C10.8 58.3 10.1 55 12 52.5Z"
            stroke="#C5A059"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="84"
            y="50"
            className="font-outfit"
            fontSize="41"
            fontWeight="700"
            letterSpacing="-1.2"
          >
            <tspan fill="#FFFFFF">Reward</tspan>
            <tspan fill="#C5A059">Grip</tspan>
          </text>
          <text
            x="86"
            y="70"
            className="font-outfit"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="5.8"
            fill="#C5A059"
          >
            REWARDS STUDIO
          </text>
        </svg>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/rewardgrip-logo.svg"
        alt="RewardGrip — Rewards Studio"
        width={213}
        height={48}
        className="h-11 w-auto object-contain md:h-12"
      />
    </span>
  );
}
