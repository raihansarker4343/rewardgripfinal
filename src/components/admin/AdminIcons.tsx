"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

function useIconId(prefix: string) {
  const id = useId();
  return `${prefix}-${id.replace(/[^a-zA-Z0-9]/g, "")}`;
}

export type AdminStatusType =
  | "approved"
  | "pending"
  | "waiting"
  | "rejected"
  | "banned"
  | "flagged"
  | "active"
  | "delivered"
  | "open"
  | "in_progress"
  | "resolved"
  | "closed";

/* ------------------------------------------------------------------ */
/* Custom Duotone Admin Navigation SVG Icons                           */
/* ------------------------------------------------------------------ */

export function AdminNavIcon({
  name,
  active = false,
  className,
}: {
  name:
    | "analytics"
    | "cashouts"
    | "users"
    | "fraud"
    | "rewards"
    | "providers"
    | "tickets"
    | "audit";
  active?: boolean;
  className?: string;
}) {
  const stroke = active ? "#C5A059" : "currentColor";
  const accent = active ? "#C5A059" : "#9CA3AF";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("h-5 w-5 shrink-0", className)}
      aria-hidden="true"
    >
      {name === "analytics" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="4" stroke={stroke} strokeWidth="1.8" />
          <path d="M7.5 15.5V12.5M12 15.5V8.5M16.5 15.5V10.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {name === "cashouts" && (
        <>
          <rect x="2.5" y="5.5" width="19" height="13" rx="3" stroke={stroke} strokeWidth="1.8" />
          <path d="M2.5 9.5H21.5" stroke={stroke} strokeWidth="1.8" />
          <circle cx="16.5" cy="14" r="1.7" fill={accent} />
        </>
      )}
      {name === "users" && (
        <>
          <circle cx="9.5" cy="8.5" r="3.2" stroke={stroke} strokeWidth="1.8" />
          <path d="M3.5 18.5C3.5 15.4 6.2 13.5 9.5 13.5C12.8 13.5 15.5 15.4 15.5 18.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17.5" cy="9.5" r="2.2" stroke={accent} strokeWidth="1.6" />
          <path d="M16.5 14C18.8 14.3 20.5 15.8 20.5 18" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {name === "fraud" && (
        <>
          <path d="M12 2.8L19.5 5.8V11.2C19.5 15.8 16.3 19.6 12 21.2C7.7 19.6 4.5 15.8 4.5 11.2V5.8L12 2.8Z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 8.2V12.2" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="15.4" r="1.1" fill={accent} />
        </>
      )}
      {name === "rewards" && (
        <>
          <rect x="3.5" y="9" width="17" height="11.5" rx="2.5" stroke={stroke} strokeWidth="1.8" />
          <path d="M12 9V20.5M3.5 13H20.5" stroke={accent} strokeWidth="1.7" />
          <path d="M12 9C10 6 6.5 6.5 7.5 9M12 9C14 6 17.5 6.5 16.5 9" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
      {name === "providers" && (
        <>
          <circle cx="12" cy="12" r="3" stroke={accent} strokeWidth="1.8" />
          <path d="M12 3V5.5M12 18.5V21M3 12H5.5M18.5 12H21M5.6 5.6L7.4 7.4M16.6 16.6L18.4 18.4M18.4 5.6L16.6 7.4M7.4 16.6L5.6 18.4" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {name === "tickets" && (
        <>
          <path d="M4 6.5C4 5.1 5.1 4 6.5 4H17.5C18.9 4 20 5.1 20 6.5V14.5C20 15.9 18.9 17 17.5 17H9L4.5 20.5V17C4.2 16.5 4 15.5 4 14.5V6.5Z" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 9.5H16M8 12.5H13" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {name === "audit" && (
        <>
          <rect x="4.5" y="3" width="15" height="18" rx="3" stroke={stroke} strokeWidth="1.8" />
          <path d="M8.5 8H15.5M8.5 12H15.5M8.5 16H12.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Custom Vector Status Badges                                         */
/* ------------------------------------------------------------------ */

const STATUS_CONFIG: Record<
  AdminStatusType,
  { label: string; bg: string; border: string; text: string; dot: string }
> = {
  approved: {
    label: "Approved",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-800",
    dot: "#059669",
  },
  delivered: {
    label: "Approved",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-800",
    dot: "#059669",
  },
  active: {
    label: "Active",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-800",
    dot: "#059669",
  },
  pending: {
    label: "Pending",
    bg: "bg-[#FBF6EC]",
    border: "border-[#C5A059]/45",
    text: "text-[#8A6A28]",
    dot: "#C5A059",
  },
  waiting: {
    label: "Waiting",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-[#1E1B4B]",
    dot: "#4338CA",
  },
  in_progress: {
    label: "In Progress",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-[#1E1B4B]",
    dot: "#4338CA",
  },
  rejected: {
    label: "Rejected",
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-800",
    dot: "#DC2626",
  },
  banned: {
    label: "Banned",
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-800",
    dot: "#DC2626",
  },
  flagged: {
    label: "Flagged / VPN",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-900",
    dot: "#D97706",
  },
  open: {
    label: "Open",
    bg: "bg-[#FBF6EC]",
    border: "border-[#C5A059]/45",
    text: "text-[#8A6A28]",
    dot: "#C5A059",
  },
  resolved: {
    label: "Resolved",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-800",
    dot: "#059669",
  },
  closed: {
    label: "Closed",
    bg: "bg-slate-100",
    border: "border-slate-200",
    text: "text-slate-700",
    dot: "#64748B",
  },
};

export function AdminStatusBadge({
  status,
  className,
}: {
  status: AdminStatusType;
  className?: string;
}) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.pending;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
        cfg.bg,
        cfg.border,
        cfg.text,
        className
      )}
    >
      <svg viewBox="0 0 14 14" className="h-3 w-3 shrink-0" aria-hidden="true">
        {(status === "approved" || status === "delivered" || status === "active" || status === "resolved") && (
          <>
            <circle cx="7" cy="7" r="6" fill={cfg.dot} fillOpacity="0.16" />
            <path d="M4.2 7.2L6.1 9.1L9.8 5.2" stroke={cfg.dot} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )}
        {(status === "pending" || status === "open") && (
          <>
            <circle cx="7" cy="7" r="6" fill={cfg.dot} fillOpacity="0.18" />
            <circle cx="7" cy="7" r="2.6" fill={cfg.dot} />
          </>
        )}
        {(status === "waiting" || status === "in_progress") && (
          <>
            <circle cx="7" cy="7" r="5.5" stroke={cfg.dot} strokeWidth="1.5" fill="none" />
            <path d="M7 4.2V7.2L9 8.4" stroke={cfg.dot} strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
        {(status === "rejected" || status === "banned") && (
          <>
            <circle cx="7" cy="7" r="6" fill={cfg.dot} fillOpacity="0.16" />
            <path d="M4.8 4.8L9.2 9.2M9.2 4.8L4.8 9.2" stroke={cfg.dot} strokeWidth="1.7" strokeLinecap="round" />
          </>
        )}
        {status === "flagged" && (
          <>
            <path d="M7 1.8L12.5 11.5H1.5L7 1.8Z" fill={cfg.dot} fillOpacity="0.18" stroke={cfg.dot} strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M7 5.2V8" stroke={cfg.dot} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="7" cy="9.8" r="0.8" fill={cfg.dot} />
          </>
        )}
        {status === "closed" && (
          <circle cx="7" cy="7" r="4" fill={cfg.dot} />
        )}
      </svg>
      {cfg.label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Custom Admin Empty-State Vector Illustrations                       */
/* ------------------------------------------------------------------ */

export function AdminEmptyStateArt({
  variant = "queue",
  className,
}: {
  variant?: "queue" | "security" | "tickets" | "audit";
  className?: string;
}) {
  const uid = useIconId("aempty");
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      className={cn("h-28 w-44", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6D2A2" />
          <stop offset="100%" stopColor="#C5A059" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="106" rx="58" ry="7" fill="#F1F5F9" />
      <rect x="44" y="24" width="92" height="72" rx="14" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <rect x="58" y="40" width="44" height="7" rx="3.5" fill="#1E1B4B" fillOpacity="0.16" />
      <rect x="58" y="54" width="64" height="6" rx="3" fill="#E5E7EB" />
      <rect x="58" y="66" width="52" height="6" rx="3" fill="#E5E7EB" />
      <circle cx="134" cy="30" r="14" fill={variant === "security" ? "#1E1B4B" : `url(#${uid}-g)`} />
      <path
        d="M128.5 30.2L132.2 33.8L139.5 26.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
