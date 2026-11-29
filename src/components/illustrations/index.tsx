"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import type { RewardCategory } from "@/types/database";

/* ------------------------------------------------------------------ */
/* Palette & helpers                                                   */
/* ------------------------------------------------------------------ */

const C = {
  indigo: "#1E1B4B",
  indigoSoft: "#2E296E",
  indigoMid: "#3B3680",
  indigoTint: "#EEF0FA",
  gold: "#C5A059",
  goldDeep: "#A8843F",
  goldLight: "#E6D2A2",
  goldTint: "#FBF6EC",
  ink: "#111827",
  slate: "#94A3B8",
  line: "#E5E7EB",
  mist: "#F8FAFC",
  white: "#FFFFFF",
  emerald: "#10B981",
};

const FONT = { fontFamily: "var(--font-outfit), ui-sans-serif, system-ui, sans-serif" };

function useSvgId(prefix: string): string {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
}

export interface ArtProps {
  className?: string;
  title?: string;
}

function a11y(title?: string) {
  return title
    ? ({ role: "img", "aria-label": title } as const)
    : ({ "aria-hidden": true, focusable: "false" } as const);
}

function Shadow({
  id,
  dy = 12,
  blur = 16,
  opacity = 0.1,
}: {
  id: string;
  dy?: number;
  blur?: number;
  opacity?: number;
}) {
  return (
    <filter id={id} x="-40%" y="-40%" width="180%" height="190%">
      <feDropShadow
        dx="0"
        dy={dy}
        stdDeviation={blur}
        floodColor={C.ink}
        floodOpacity={opacity}
      />
    </filter>
  );
}

/** Deterministic 5-point star path (safe for SSR hydration). */
export function starPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(
      `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`
    );
  }
  return `M${pts.join("L")}Z`;
}

/* ------------------------------------------------------------------ */
/* Decorative primitives                                               */
/* ------------------------------------------------------------------ */

export function GoldUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 14"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 10C48 3 126 2 197 8"
        stroke={C.gold}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} aria-hidden="true" focusable="false">
      <path
        d="M0 36V22C0 9 7 2 19 0l2 5c-7 2-10 7-10 13h9v18zm27 0V22C27 9 34 2 46 0l2 5c-7 2-10 7-10 13h9v18z"
        fill={C.gold}
      />
    </svg>
  );
}

export function CtaRingsArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {[70, 130, 190, 250, 310, 370, 430].map((r) => (
        <circle key={`a-${r}`} cx="720" cy="30" r={r} fill="none" stroke={C.white} strokeOpacity="0.07" />
      ))}
      {[60, 120, 180, 240].map((r) => (
        <circle key={`b-${r}`} cx="40" cy="390" r={r} fill="none" stroke={C.gold} strokeOpacity="0.12" />
      ))}
      <circle cx="720" cy="30" r="5" fill={C.gold} />
      <path d={starPath(130, 70, 6)} fill={C.gold} opacity="0.6" />
      <path d={starPath(620, 330, 5)} fill={C.white} opacity="0.35" />
      <circle cx="560" cy="90" r="2.5" fill={C.white} opacity="0.4" />
      <circle cx="260" cy="320" r="2" fill={C.gold} opacity="0.6" />
    </svg>
  );
}

function brandMark(index: number) {
  switch (index % 8) {
    case 0:
      return (
        <>
          <circle cx="13.5" cy="16" r="6.5" fill={C.gold} />
          <circle cx="19.5" cy="16" r="6.5" fill={C.white} fillOpacity="0.85" />
        </>
      );
    case 1:
      return (
        <rect
          x="10"
          y="10"
          width="12"
          height="12"
          rx="3"
          fill="none"
          stroke={C.gold}
          strokeWidth="2.5"
          transform="rotate(45 16 16)"
        />
      );
    case 2:
      return <path d="M16 8.5l8 15H8z" fill={C.gold} />;
    case 3:
      return (
        <path d="M16 8a8 8 0 1 0 8 8" stroke={C.gold} strokeWidth="3" strokeLinecap="round" fill="none" />
      );
    case 4:
      return (
        <>
          <rect x="9" y="17" width="3.5" height="7" rx="1.2" fill={C.white} />
          <rect x="14.25" y="13" width="3.5" height="11" rx="1.2" fill={C.white} fillOpacity="0.8" />
          <rect x="19.5" y="9" width="3.5" height="15" rx="1.2" fill={C.gold} />
        </>
      );
    case 5:
      return <path d="M16 8l7 4v8l-7 4-7-4v-8z" stroke={C.gold} strokeWidth="2.2" fill="none" />;
    case 6:
      return (
        <>
          <circle cx="16" cy="16" r="7.5" fill="none" stroke={C.white} strokeOpacity="0.9" strokeWidth="2.5" />
          <circle cx="16" cy="16" r="3" fill={C.gold} />
        </>
      );
    default:
      return (
        <>
          <path d="M8 19a8 8 0 0 1 16 0z" fill={C.gold} />
          <rect x="8" y="21.5" width="16" height="2.5" rx="1.25" fill={C.white} />
        </>
      );
  }
}

export function BrandGlyph({ index, className }: { index: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill={C.indigo} />
      {brandMark(index)}
    </svg>
  );
}

const QR_PATH = (() => {
  let d = "";
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      if (inFinder) continue;
      if ((x * 3 + y * 7 + x * y) % 5 < 2) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
})();

export function QrArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-1 -1 23 23"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="-1" y="-1" width="23" height="23" fill={C.white} />
      <path d={QR_PATH} fill={C.ink} />
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill={C.ink} />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill={C.white} />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill={C.indigo} />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Landing: product preview                                            */
/* ------------------------------------------------------------------ */

export function DashboardPreviewArt({ className, title }: ArtProps) {
  const clip = useSvgId("dp-clip");
  const shadow = useSvgId("dp-shadow");
  const grad = useSvgId("dp-grad");

  const stats = [
    { x: 120, label: 64, value: "$24.80", tint: C.goldTint, dot: C.gold },
    { x: 340, label: 76, value: "Level 4", tint: C.indigoTint, dot: C.indigo },
    { x: 560, label: 56, value: "38 done", tint: "#ECFDF5", dot: C.emerald },
  ];
  const cards = [
    { x: 120, y: 240, pay: "$3.29", min: "12 min", score: "92" },
    { x: 340, y: 240, pay: "$4.15", min: "14 min", score: "95" },
    { x: 560, y: 240, pay: "$2.45", min: "9 min", score: "84" },
    { x: 120, y: 416, pay: "$1.89", min: "11 min", score: "78" },
    { x: 340, y: 416, pay: "$2.10", min: "10 min", score: "69" },
    { x: 560, y: 416, pay: "$1.33", min: "4 min", score: "63" },
  ];
  const bars = [36, 50, 42, 62, 56, 76, 90];

  return (
    <svg viewBox="0 0 1120 600" fill="none" className={cn("h-auto w-full", className)} {...a11y(title)}>
      <defs>
        <clipPath id={clip}>
          <rect width="1120" height="600" rx="20" />
        </clipPath>
        <Shadow id={shadow} dy={4} blur={8} opacity={0.06} />
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.indigoSoft} />
          <stop offset="100%" stopColor={C.indigo} />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clip})`}>
        <rect width="1120" height="600" fill={C.white} />

        {/* Browser chrome */}
        <rect width="1120" height="52" fill={C.mist} />
        <line x1="0" y1="52" x2="1120" y2="52" stroke={C.line} />
        {[28, 48, 68].map((cx) => (
          <circle key={cx} cx={cx} cy="26" r="6" fill={C.line} />
        ))}
        <rect x="410" y="14" width="300" height="24" rx="12" fill={C.white} stroke={C.line} />
        <circle cx="430" cy="26" r="4" fill={C.gold} />
        <rect x="442" y="23" width="140" height="6" rx="3" fill={C.slate} opacity="0.45" />

        {/* Sidebar */}
        <rect x="0" y="52" width="88" height="548" fill={C.indigo} />
        <rect x="24" y="72" width="40" height="40" rx="12" fill={C.white} opacity="0.1" />
        <circle cx="44" cy="92" r="9" stroke={C.gold} strokeWidth="2.5" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x="28"
            y={140 + i * 56}
            width="32"
            height="32"
            rx="10"
            fill={i === 0 ? C.gold : C.white}
            opacity={i === 0 ? 1 : 0.14}
          />
        ))}

        {/* Header */}
        <rect x="120" y="74" width="230" height="16" rx="8" fill={C.ink} opacity="0.85" />
        <rect x="120" y="98" width="170" height="8" rx="4" fill={C.slate} opacity="0.5" />
        <rect x="946" y="72" width="150" height="34" rx="17" fill={C.mist} stroke={C.line} />
        <circle cx="966" cy="89" r="8" fill={C.gold} />
        <text x="982" y="94" fontSize="15" fontWeight="800" fill={C.ink} style={FONT}>
          $24.80
        </text>

        {/* Stat cards */}
        {stats.map((s) => (
          <g key={s.x}>
            <g filter={`url(#${shadow})`}>
              <rect x={s.x} y="128" width="200" height="92" rx="16" fill={C.white} stroke={C.line} />
            </g>
            <rect x={s.x + 18} y="146" width="30" height="30" rx="9" fill={s.tint} />
            <circle cx={s.x + 33} cy="161" r="6" fill={s.dot} />
            <rect x={s.x + 60} y="157" width={s.label} height="8" rx="4" fill={C.slate} opacity="0.5" />
            <text x={s.x + 18} y="205" fontSize="22" fontWeight="800" fill={C.ink} style={FONT}>
              {s.value}
            </text>
          </g>
        ))}

        {/* Survey cards */}
        {cards.map((card) => (
          <g key={`${card.x}-${card.y}`}>
            <g filter={`url(#${shadow})`}>
              <rect x={card.x} y={card.y} width="200" height="160" rx="16" fill={C.white} stroke={C.line} />
            </g>
            <rect x={card.x + 16} y={card.y + 16} width="64" height="18" rx="9" fill={C.mist} stroke={C.line} />
            <rect x={card.x + 140} y={card.y + 16} width="44" height="18" rx="9" fill={C.goldTint} />
            <circle cx={card.x + 151} cy={card.y + 25} r="3.5" fill={C.gold} />
            <text x={card.x + 158} y={card.y + 29} fontSize="10" fontWeight="700" fill={C.goldDeep} style={FONT}>
              {card.score}
            </text>
            <text
              x={card.x + 100}
              y={card.y + 78}
              fontSize="28"
              fontWeight="800"
              fill={C.ink}
              textAnchor="middle"
              style={FONT}
            >
              {card.pay}
            </text>
            <text
              x={card.x + 100}
              y={card.y + 99}
              fontSize="12"
              fill="#64748B"
              textAnchor="middle"
              style={FONT}
            >
              {card.min}
            </text>
            <rect x={card.x + 82} y={card.y + 110} width="36" height="3" rx="1.5" fill={C.gold} />
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={starPath(card.x + 72 + i * 14, card.y + 132, 5)} fill={C.gold} />
            ))}
          </g>
        ))}

        {/* Balance card */}
        <rect x="780" y="128" width="316" height="220" rx="20" fill={`url(#${grad})`} />
        <circle cx="1080" cy="140" r="70" fill={C.white} opacity="0.05" />
        <text x="804" y="162" fontSize="12" fill={C.white} opacity="0.7" style={FONT}>
          Available balance
        </text>
        <text x="804" y="204" fontSize="36" fontWeight="800" fill={C.white} style={FONT}>
          $248.60
        </text>
        <rect x="804" y="222" width="268" height="8" rx="4" fill={C.white} opacity="0.15" />
        <rect x="804" y="222" width="196" height="8" rx="4" fill={C.gold} />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={806 + i * 38}
            y={328 - h}
            width="22"
            height={h}
            rx="5"
            fill={i === bars.length - 1 ? C.gold : C.white}
            opacity={i === bars.length - 1 ? 1 : 0.18}
          />
        ))}

        {/* Streak card */}
        <g filter={`url(#${shadow})`}>
          <rect x="780" y="364" width="316" height="212" rx="20" fill={C.white} stroke={C.line} />
        </g>
        <rect x="804" y="388" width="120" height="10" rx="5" fill={C.ink} opacity="0.8" />
        <circle cx="862" cy="486" r="44" stroke={C.line} strokeWidth="10" />
        <circle
          cx="862"
          cy="486"
          r="44"
          stroke={C.gold}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="184.3 276.5"
          transform="rotate(-90 862 486)"
        />
        <text x="862" y="493" fontSize="20" fontWeight="800" fill={C.ink} textAnchor="middle" style={FONT}>
          4/6
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const cx = 960 + (i % 3) * 40;
          const cy = 458 + Math.floor(i / 3) * 52;
          const done = i < 4;
          return (
            <g key={i}>
              <circle
                cx={cx}
                cy={cy}
                r="14"
                fill={done ? C.goldTint : C.mist}
                stroke={done ? C.gold : C.line}
                strokeDasharray={done ? undefined : "3 3"}
              />
              {done && (
                <path
                  d={`M${cx - 5} ${cy}l3.5 3.5L${cx + 6} ${cy - 4}`}
                  stroke={C.goldDeep}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
      </g>
      <rect x="0.5" y="0.5" width="1119" height="599" rx="19.5" stroke={C.line} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Landing: how-it-works step illustrations                            */
/* ------------------------------------------------------------------ */

export function StepSignupArt({ className, title }: ArtProps) {
  const shadow = useSvgId("s1");
  return (
    <svg viewBox="0 0 320 200" fill="none" className={cn("h-auto w-full", className)} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={10} blur={14} opacity={0.08} />
      </defs>
      <rect width="320" height="200" fill="#F8F9FC" />
      <circle cx="278" cy="34" r="56" fill={C.indigoTint} opacity="0.85" />
      <circle cx="34" cy="184" r="44" fill={C.goldTint} />

      {/* Left & Right Star Accents matching reference */}
      <path d={starPath(62, 60, 6.5)} fill={C.gold} opacity="0.75" />
      <path d={starPath(42, 108, 10)} fill={C.indigoSoft} />
      <path d={starPath(256, 114, 9.5)} fill={C.gold} opacity="0.85" />
      <path d={starPath(268, 138, 5)} fill={C.indigoSoft} opacity="0.85" />

      {/* Elevated Sign-Up Form Card */}
      <g filter={`url(#${shadow})`}>
        <rect x="80" y="28" width="160" height="146" rx="16" fill={C.white} stroke={C.line} />
      </g>

      {/* Avatar Badge */}
      <circle cx="160" cy="56" r="14" fill={C.indigo} />
      <circle cx="160" cy="52" r="4.8" fill={C.white} />
      <path d="M151 64a9 6 0 0 1 18 0z" fill={C.white} />

      {/* Email Input Row */}
      <rect x="98" y="82" width="124" height="17" rx="8.5" fill="#F8FAFC" stroke="#DCE1EA" />
      <rect x="108" y="88.5" width="62" height="4" rx="2" fill="#64748B" opacity="0.8" />

      {/* Deeper-Contrast Password Dots Row */}
      <rect x="98" y="106" width="124" height="17" rx="8.5" fill="#F8FAFC" stroke="#DCE1EA" />
      {[110, 117, 124, 131, 138].map((cx) => (
        <circle key={cx} cx={cx} cy="114.5" r="2.2" fill="#334155" />
      ))}

      {/* Deep-Contrast Indigo CTA Strip */}
      <rect x="98" y="133" width="124" height="23" rx="11.5" fill={C.indigo} />
      <rect x="136" y="142.5" width="48" height="4" rx="2" fill={C.white} opacity="0.95" />

      {/* Gold Checkmark Badge */}
      <g filter={`url(#${shadow})`}>
        <circle cx="238" cy="34" r="16" fill={C.gold} />
      </g>
      <path
        d="M231 34l5 5 9-10"
        stroke={C.white}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StepSurveyArt({ className, title }: ArtProps) {
  const shadow = useSvgId("s2");
  const popShadow = useSvgId("s2pop");
  const options = [
    { y: 74, w: 58, selected: false },
    { y: 98, w: 76, selected: true },
    { y: 122, w: 46, selected: false },
  ];
  return (
    <svg viewBox="0 0 320 200" fill="none" className={cn("h-auto w-full", className)} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={10} blur={14} opacity={0.08} />
        <Shadow id={popShadow} dy={12} blur={16} opacity={0.12} />
      </defs>
      <rect width="320" height="200" fill="#F8F9FC" />
      <circle cx="42" cy="36" r="48" fill={C.indigoTint} opacity="0.85" />
      <circle cx="290" cy="176" r="52" fill={C.goldTint} />

      {/* Subtle Rotated Backing Card */}
      <rect
        x="96"
        y="22"
        width="148"
        height="148"
        rx="16"
        fill={C.white}
        stroke={C.line}
        opacity="0.72"
        transform="rotate(6 170 96)"
      />

      {/* Base Survey Checklist Card */}
      <g filter={`url(#${shadow})`}>
        <rect x="70" y="24" width="156" height="150" rx="16" fill={C.white} stroke={C.line} />
      </g>
      <rect x="88" y="42" width="82" height="7" rx="3.5" fill="#334155" />
      <rect x="88" y="55" width="108" height="5" rx="2.5" fill="#94A3B8" opacity="0.65" />

      {options.map((o) => (
        <g key={o.y}>
          <rect
            x="88"
            y={o.y}
            width="120"
            height="18"
            rx="9"
            fill={o.selected ? C.indigoTint : C.white}
            stroke={o.selected ? C.indigo : C.line}
          />
          {o.selected ? (
            <>
              <circle cx="99" cy={o.y + 9} r="5" fill={C.indigo} />
              <circle cx="99" cy={o.y + 9} r="2" fill={C.white} />
            </>
          ) : (
            <circle cx="99" cy={o.y + 9} r="4.5" stroke="#94A3B8" />
          )}
          <rect x="110" y={o.y + 7} width={o.w} height="4" rx="2" fill="#64748B" opacity="0.55" />
        </g>
      ))}

      <rect x="88" y="152" width="100" height="6" rx="3" fill={C.line} />
      <rect x="88" y="152" width="66" height="6" rx="3" fill={C.gold} />

      {/* Top-Right Indigo & Gold Star Badge */}
      <g filter={`url(#${shadow})`}>
        <circle cx="226" cy="32" r="16" fill={C.indigo} />
      </g>
      <path d={starPath(226, 32, 7.5)} fill={C.gold} />

      {/* Overlapping Floating Mini-Survey Card (Bottom-Right, matching reference) */}
      <g filter={`url(#${popShadow})`}>
        <rect x="150" y="102" width="152" height="78" rx="14" fill={C.white} stroke={C.line} />
      </g>
      <text x="164" y="122" fontSize="11" fontWeight="800" fill={C.ink} style={FONT}>
        Consumer Tech Survey
      </text>

      {/* Distinct Indigo/Gold +$1.50 Badge + 8 min */}
      <rect x="164" y="130" width="48" height="20" rx="10" fill={C.indigo} />
      <text
        x="188"
        y="143.5"
        fontSize="10"
        fontWeight="800"
        fill={C.goldLight}
        textAnchor="middle"
        style={FONT}
      >
        +$1.50
      </text>

      <circle cx="223" cy="140" r="4.8" stroke="#64748B" strokeWidth="1.2" />
      <path d="M223 137.5v2.6l1.7 1.1" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
      <text x="231.5" y="143.5" fontSize="10" fontWeight="600" fill="#475569" style={FONT}>
        8 min
      </text>

      {/* 5 Inline Champagne Gold Stars */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={starPath(170 + i * 13.5, 164, 5)} fill={C.gold} />
      ))}
    </svg>
  );
}

export function StepPayoutArt({ className, title }: ArtProps) {
  const shadow = useSvgId("s3");
  const grad = useSvgId("s3g");
  return (
    <svg viewBox="0 0 320 200" fill="none" className={cn("h-auto w-full", className)} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={10} blur={14} opacity={0.1} />
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.indigoSoft} />
          <stop offset="100%" stopColor={C.indigo} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="#F8F9FC" />
      <circle cx="276" cy="34" r="54" fill={C.goldTint} />
      <circle cx="36" cy="176" r="48" fill={C.indigoTint} opacity="0.85" />

      {/* Top-Left "< 30 min" Pill */}
      <g filter={`url(#${shadow})`}>
        <rect x="64" y="22" width="96" height="28" rx="14" fill={C.white} stroke={C.line} />
      </g>
      <circle cx="80" cy="36" r="4" fill={C.emerald} />
      <text x="90" y="40.5" fontSize="12" fontWeight="700" fill={C.ink} style={FONT}>
        {"< 30 min"}
      </text>

      {/* Floating PayPal Tile 1 (Emerging from top of wallet) */}
      <g filter={`url(#${shadow})`}>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-4; 0,0"
          dur="3.4s"
          repeatCount="indefinite"
        />
        <g transform="rotate(-10 174 56)">
          <rect x="154" y="40" width="40" height="30" rx="8" fill={C.white} stroke={C.line} />
          <path
            d="M170 47.5h5.2c2.4 0 3.7 1.2 3.4 3.4-.3 2.4-2 3.8-4.5 3.8h-2l-1 5.8h-3l1.9-13z"
            fill="#003087"
          />
          <path
            d="M172.4 50.4h4.4c2 0 3.1 1 2.8 2.9-.3 2.1-1.8 3.2-3.9 3.2h-1.7l-.9 5h-2.5l1.8-11.1z"
            fill="#0070E0"
            fillOpacity="0.9"
          />
        </g>
      </g>

      {/* Floating PayPal Tile 2 (Upper right) */}
      <g filter={`url(#${shadow})`}>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-5; 0,0"
          dur="4.1s"
          begin="0.5s"
          repeatCount="indefinite"
        />
        <g transform="rotate(8 232 38)">
          <rect x="215" y="24" width="34" height="26" rx="7" fill={C.white} stroke={C.line} />
          <path
            d="M228.5 30.5h4.4c2 0 3.1 1 2.8 2.9-.3 2-1.7 3.2-3.8 3.2h-1.7l-.8 4.8h-2.5l1.6-10.9z"
            fill="#003087"
          />
          <path
            d="M230.5 33h3.6c1.7 0 2.6.8 2.3 2.4-.2 1.7-1.5 2.7-3.2 2.7h-1.4l-.7 4.1h-2.1l1.5-9.2z"
            fill="#0070E0"
            fillOpacity="0.9"
          />
        </g>
      </g>

      {/* Floating VISA Mini Card (Right) */}
      <g filter={`url(#${shadow})`}>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-4.5; 0,0"
          dur="3.8s"
          begin="0.9s"
          repeatCount="indefinite"
        />
        <g transform="rotate(14 256 76)">
          <rect x="232" y="61" width="48" height="30" rx="7" fill="#1E295E" />
          <rect x="232.5" y="61.5" width="47" height="29" rx="6.5" stroke={C.white} strokeOpacity="0.2" />
          <text
            x="256"
            y="80.5"
            fontSize="11.5"
            fontWeight="900"
            fill={C.white}
            textAnchor="middle"
            style={FONT}
          >
            VISA
          </text>
        </g>
      </g>

      {/* Playful Floating Golden Coin Dots */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 0,-3.5; 0,0"
          dur="3s"
          repeatCount="indefinite"
        />
        <circle cx="198" cy="28" r="4.5" fill={C.gold} />
        <circle cx="212" cy="60" r="3.5" fill={C.gold} opacity="0.85" />
        <circle cx="272" cy="48" r="3.5" fill={C.gold} opacity="0.8" />
        <circle cx="222" cy="96" r="4" fill={C.gold} />
        <circle cx="264" cy="108" r="3" fill={C.goldDeep} opacity="0.75" />
      </g>

      {/* Indigo Digital Wallet */}
      <g filter={`url(#${shadow})`}>
        <rect x="52" y="68" width="152" height="100" rx="18" fill={`url(#${grad})`} />
      </g>
      <rect x="52" y="68" width="152" height="30" rx="18" fill={C.white} opacity="0.06" />
      <rect x="70" y="116" width="44" height="9" rx="4.5" fill={C.gold} />
      <rect x="70" y="136" width="64" height="6" rx="3" fill={C.white} opacity="0.75" />
      <rect x="162" y="104" width="54" height="30" rx="15" fill={C.indigoMid} stroke={C.gold} strokeOpacity="0.65" />
      <circle cx="178" cy="119" r="6" fill={C.gold} />

      {/* Stacked Golden Coins */}
      {[152, 142, 132].map((y) => (
        <g key={y}>
          <ellipse cx="254" cy={y + 5} rx="24" ry="8" fill={C.goldDeep} />
          <ellipse cx="254" cy={y} rx="24" ry="8" fill={C.gold} />
        </g>
      ))}
      <ellipse cx="254" cy="132" rx="15" ry="4.5" fill={C.goldLight} opacity="0.7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Rewards — Realistic Multi-Layered SVG Icons & Card Artwork          */
/* ------------------------------------------------------------------ */

export function RewardCategoryIcon({
  category,
  className,
}: {
  category: RewardCategory;
  className?: string;
}) {
  const uid = useSvgId(`rcat-${category}`);
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn("h-5 w-5 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3DFB2" />
          <stop offset="50%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#8F6B29" />
        </linearGradient>
        <linearGradient id={`${uid}-em`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${uid}-bl`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-rs`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>

      {category === "cash" && (
        <>
          <rect x="4" y="5" width="20" height="13" rx="2.5" fill="#065F46" transform="rotate(-6 14 11.5)" />
          <rect x="3" y="8" width="22" height="14" rx="3" fill={`url(#${uid}-em)`} stroke="#ECFDF5" strokeWidth="0.8" />
          <rect x="5" y="10" width="18" height="10" rx="1.8" stroke="#A7F3D0" strokeOpacity="0.7" strokeWidth="0.8" />
          <circle cx="14" cy="15" r="3.6" fill="#064E3B" fillOpacity="0.35" stroke="#ECFDF5" strokeWidth="1" />
          <circle cx="21.5" cy="20.5" r="4.2" fill={`url(#${uid}-g)`} stroke="#FFFFFF" strokeWidth="0.9" />
        </>
      )}

      {category === "gift_cards" && (
        <>
          <rect x="4" y="11" width="20" height="13" rx="2.5" fill={`url(#${uid}-g)`} />
          <rect x="3" y="8" width="22" height="4.5" rx="1.8" fill="#D4AF6A" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="0.6" />
          <rect x="12.4" y="8" width="3.2" height="16" fill="#1E1B4B" />
          <path
            d="M14 8C11.5 4.2 7.5 4.8 9.2 7.8C10 9 14 8 14 8ZM14 8C16.5 4.2 20.5 4.8 18.8 7.8C18 9 14 8 14 8Z"
            fill="#1E1B4B"
            stroke="#F3DFB2"
            strokeWidth="0.7"
          />
        </>
      )}

      {category === "credit_card" && (
        <>
          <rect x="2.5" y="6" width="23" height="16" rx="3.2" fill={`url(#${uid}-bl)`} stroke="#DBEAFE" strokeOpacity="0.5" strokeWidth="0.7" />
          <rect x="2.5" y="9.5" width="23" height="3" fill="#0F172A" fillOpacity="0.45" />
          <rect x="5.5" y="14" width="5.5" height="4.2" rx="1" fill={`url(#${uid}-g)`} />
          <circle cx="19" cy="17.5" r="2.4" fill="#EF4444" fillOpacity="0.9" />
          <circle cx="21.5" cy="17.5" r="2.4" fill="#F59E0B" fillOpacity="0.9" />
        </>
      )}

      {category === "donations" && (
        <>
          <circle cx="14" cy="14" r="10.5" fill="#FFF1F2" stroke="#FECDD3" strokeWidth="1" />
          <path
            d="M14 20.8C14 20.8 7.2 16.4 7.2 11.7C7.2 9.5 8.9 8 10.9 8C12.2 8 13.4 8.7 14 9.8C14.6 8.7 15.8 8 17.1 8C19.1 8 20.8 9.5 20.8 11.7C20.8 16.4 14 20.8 14 20.8Z"
            fill={`url(#${uid}-rs)`}
          />
          <path d="M10.2 10.4C10.8 9.7 11.6 9.5 12.2 9.7" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function RewardItemBadge({
  provider,
  category,
  className,
}: {
  provider: string;
  category: RewardCategory;
  className?: string;
}) {
  const uid = useSvgId("rib");
  const key = provider.toLowerCase();

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={cn("h-10 w-10 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-tile`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E3B8" />
          <stop offset="50%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#8B6926" />
        </linearGradient>
        <linearGradient id={`${uid}-pp1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#003087" />
          <stop offset="100%" stopColor="#001C64" />
        </linearGradient>
        <linearGradient id={`${uid}-pp2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#009CDE" />
          <stop offset="100%" stopColor="#0070E0" />
        </linearGradient>
        <linearGradient id={`${uid}-visa`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1A1F71" />
          <stop offset="100%" stopColor="#2557D6" />
        </linearGradient>
        <linearGradient id={`${uid}-spot`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22E57A" />
          <stop offset="100%" stopColor="#159947" />
        </linearGradient>
        <linearGradient id={`${uid}-drop`} x1="0.3" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <filter id={`${uid}-sh`} x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.22" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-sh)`}>
        <rect x="2" y="2" width="40" height="40" rx="12" fill={`url(#${uid}-tile)`} />
        <rect x="2.5" y="2.5" width="39" height="39" rx="11.5" stroke="#FFFFFF" strokeOpacity="0.85" />
      </g>

      {key.includes("paypal") ? (
        <>
          <path
            d="M16.5 11H24.2C27.6 11 29.6 12.7 29.1 16C28.6 19.6 26.1 21.6 22.4 21.6H19.4L17.9 30.5H13.5L16.5 11Z"
            fill={`url(#${uid}-pp1)`}
          />
          <path
            d="M19.8 15.2H26.4C29.3 15.2 31 16.7 30.5 19.6C30 22.8 27.8 24.5 24.6 24.5H22.1L20.8 32.5H17L19.8 15.2Z"
            fill={`url(#${uid}-pp2)`}
            fillOpacity="0.92"
          />
        </>
      ) : key.includes("pearlpay") ? (
        <>
          <path d="M22 10L33 15.5V18H11V15.5L22 10Z" fill="#1D4ED8" />
          <rect x="13.5" y="19.5" width="3" height="9" rx="1" fill="#3B82F6" />
          <rect x="20.5" y="19.5" width="3" height="9" rx="1" fill="#3B82F6" />
          <rect x="27.5" y="19.5" width="3" height="9" rx="1" fill="#3B82F6" />
          <rect x="11" y="29.5" width="22" height="3" rx="1.2" fill="#1E3A8A" />
          <circle cx="30.5" cy="14" r="4.2" fill={`url(#${uid}-gold)`} />
        </>
      ) : key.includes("visa") ? (
        <>
          <rect x="7" y="13" width="30" height="18" rx="3.5" fill={`url(#${uid}-visa)`} />
          <path d="M7 16.5C15 16.5 22 14.5 37 13.5V13H7V16.5Z" fill="#F7B600" />
          <rect x="10.5" y="19.5" width="6" height="4.5" rx="1" fill={`url(#${uid}-gold)`} />
          <path d="M22.5 26.5L24.8 18.5H27.2L24.9 26.5H22.5ZM29 18.5L31.4 24.1L32.6 18.5H34.8L32.4 26.5H30.1L27.5 19.9L29 18.5Z" fill="#FFFFFF" />
        </>
      ) : key.includes("mastercard") ? (
        <>
          <circle cx="18.2" cy="22" r="8.2" fill="#EB001B" />
          <circle cx="25.8" cy="22" r="8.2" fill="#F79E1B" />
          <path
            d="M22 15.5A8.2 8.2 0 0 1 25.1 22A8.2 8.2 0 0 1 22 28.5A8.2 8.2 0 0 1 18.9 22A8.2 8.2 0 0 1 22 15.5Z"
            fill="#FF5F00"
          />
        </>
      ) : key.includes("amazon") ? (
        <>
          <rect x="10" y="12" width="24" height="19" rx="4" fill="#111827" />
          <path
            d="M14 23.5C18.2 26.6 25.2 26.8 29.8 23.6"
            stroke="#FF9900"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M27.8 22.3L30.6 23.2L29.4 26"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="15" y="16" width="10" height="2.4" rx="1.2" fill="#FFFFFF" fillOpacity="0.85" />
        </>
      ) : key.includes("apple") ? (
        <>
          <path
            d="M25.6 19.3C25.6 16.9 27.6 15.6 27.7 15.5C26.5 13.8 24.7 13.6 24.1 13.5C22.6 13.3 21.1 14.4 20.3 14.4C19.5 14.4 18.3 13.5 17 13.5C15.3 13.5 13.7 14.5 12.9 16C11.1 19.1 12.4 23.7 14.1 26.2C15 27.4 16 28.8 17.3 28.7C18.6 28.6 19.1 27.9 20.6 27.9C22.1 27.9 22.5 28.7 23.9 28.7C25.3 28.7 26.1 27.5 27 26.2C28 24.8 28.4 23.4 28.4 23.3C28.3 23.2 25.6 22.2 25.6 19.3Z"
            fill="#111827"
          />
          <path
            d="M23.1 11.8C23.8 10.9 24.3 9.7 24.1 8.5C23.1 8.6 21.8 9.2 21.1 10.1C20.5 10.8 19.9 12.1 20.1 13.2C21.2 13.3 22.4 12.7 23.1 11.8Z"
            fill="#111827"
          />
        </>
      ) : key.includes("starbucks") ? (
        <>
          <circle cx="22" cy="22" r="11" fill="#00704A" />
          <circle cx="22" cy="22" r="8.5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" />
          <path d={starPath(22, 18.5, 3.2)} fill="#FFFFFF" />
          <path d="M16.5 25.5C18.5 23.5 25.5 23.5 27.5 25.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 28C19.8 26.7 24.2 26.7 26 28" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </>
      ) : key.includes("spotify") ? (
        <>
          <circle cx="22" cy="22" r="11.5" fill={`url(#${uid}-spot)`} />
          <path d="M16 19.2C20.2 17.9 25.1 18.2 28.6 20.1" stroke="#09150E" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M17 22.8C20.5 21.8 24.4 22.1 27.3 23.7" stroke="#09150E" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 26.2C20.8 25.4 23.8 25.7 26 26.9" stroke="#09150E" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : key.includes("uber") ? (
        <>
          <rect x="10" y="10" width="24" height="24" rx="7" fill="#090D16" />
          <circle cx="22" cy="22" r="5.5" stroke="#FFFFFF" strokeWidth="2.2" />
          <rect x="10" y="21" width="7" height="2.2" fill="#FFFFFF" />
          <circle cx="29.5" cy="14.5" r="2.2" fill="#10B981" />
        </>
      ) : key.includes("target") ? (
        <>
          <circle cx="22" cy="22" r="11" fill="#CC0000" />
          <circle cx="22" cy="22" r="7.2" fill="#FFFFFF" />
          <circle cx="22" cy="22" r="3.6" fill="#CC0000" />
        </>
      ) : key.includes("water") ? (
        <>
          <path
            d="M22 10C22 10 13.5 19.8 13.5 25.2C13.5 29.9 17.3 33.5 22 33.5C26.7 33.5 30.5 29.9 30.5 25.2C30.5 19.8 22 10 22 10Z"
            fill={`url(#${uid}-drop)`}
          />
          <path
            d="M17.2 24.5C17.2 27.2 19 29.4 21.5 30"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      ) : key.includes("binance") ? (
        <>
          <rect x="8" y="8" width="28" height="28" rx="8" fill="#181A20" />
          <path d="M22 12.2L25.4 15.6L19.1 21.9L15.7 18.5L22 12.2Z" fill="#F3BA2F" />
          <path d="M27.3 17.5L30.7 20.9L22 29.6L13.3 20.9L16.7 17.5L22 22.8L27.3 17.5Z" fill="#F3BA2F" />
          <path d="M12.2 19.6L14.6 22L12.2 24.4L9.8 22L12.2 19.6Z" fill="#F3BA2F" />
          <path d="M31.8 19.6L34.2 22L31.8 24.4L29.4 22L31.8 19.6Z" fill="#F3BA2F" />
          <path d="M22 18.6L24.4 21L22 23.4L19.6 21L22 18.6Z" fill="#F3BA2F" />
        </>
      ) : key.includes("bitcoin") ? (
        <>
          <circle cx="22" cy="22" r="12" fill="#F7931A" />
          <circle cx="22" cy="22" r="10.2" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="0.9" />
          <path
            d="M25.4 20.6C25.7 18.8 24.3 17.8 22.4 17.2L23 14.8L21.5 14.4L20.9 16.7L19.7 16.4L20.3 14.1L18.8 13.7L18.2 16.1L15.2 15.3L14.8 16.9C14.8 16.9 15.9 17.2 15.9 17.2C16.5 17.4 16.6 17.8 16.6 18.1L15.1 24.1C15 24.3 14.8 24.7 14.1 24.5L13.1 24.2L12.4 25.9L15.3 26.6L14.7 29L16.2 29.4L16.8 27L18 27.3L17.4 29.7L18.9 30.1L19.5 27.7C22.2 28.2 24.3 28 25.2 25.5C25.9 23.5 25.2 22.3 23.8 21.6C24.8 21.4 25.3 20.8 25.4 20.6ZM22.9 24.7C22.4 26.7 19.1 25.6 18 25.3L18.9 21.8C20 22.1 23.4 22.7 22.9 24.7ZM23.4 20.4C23 22.2 20.2 21.3 19.3 21.1L20.1 17.9C21 18.1 23.9 18.6 23.4 20.4Z"
            fill="#FFFFFF"
          />
        </>
      ) : key.includes("litecoin") ? (
        <>
          <circle cx="22" cy="22" r="12" fill="#345D9D" />
          <circle cx="22" cy="22" r="10.2" stroke="#BFDBFE" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M19.8 14H23.2L21.3 21.2L23.5 20.4L23 22.4L20.8 23.2L19.9 26.5H27.2L26.5 29.2H15.8L17.3 23.8L15.6 24.4L16.1 22.4L17.8 21.8L19.8 14Z" fill="#FFFFFF" />
        </>
      ) : key.includes("tron") ? (
        <>
          <circle cx="22" cy="22" r="12" fill="#EF0027" />
          <path d="M13.5 14.5L29.5 17.4L31.5 19.5L20.8 32L13.5 14.5Z" fill="#FFFFFF" fillOpacity="0.16" />
          <path
            d="M14.2 14.8L28.5 17.4L30.8 19.6L21.1 31.2L14.2 14.8ZM16.3 16.5L21.1 28.4L25.1 20.2L16.3 16.5ZM26.5 19.4L29.1 19.8L27.5 18.1L26.5 19.4ZM26.6 20.8L22.5 28.6L28.9 20.8H26.6Z"
            fill="#FFFFFF"
          />
        </>
      ) : key.includes("tree") ? (
        <>
          <path
            d="M22 10L29.5 20.5H25.8L31 27.5H13L18.2 20.5H14.5L22 10Z"
            fill={`url(#${uid}-leaf)`}
          />
          <rect x="20.4" y="27.5" width="3.2" height="5.5" rx="1" fill="#78350F" />
        </>
      ) : (
        <g transform="translate(8 8)">
          <RewardCategoryIcon category={category} className="h-7 w-7" />
        </g>
      )}
    </svg>
  );
}

export function RewardArt({
  category,
  color,
  provider = "",
  className,
}: {
  category: RewardCategory;
  color: string;
  provider?: string;
  className?: string;
}) {
  const uid = useSvgId("rart");
  const key = provider.toLowerCase();

  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#242063" />
          <stop offset="52%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.8" cy="0.32" r="0.62">
          <stop
            offset="0%"
            stopColor={
              key.includes("binance")
                ? "#F3BA2F"
                : key.includes("pearlpay")
                  ? "#3B82F6"
                  : key.includes("paypal")
                    ? "#38BDF8"
                    : "#F5E3B8"
            }
            stopOpacity="0.28"
          />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-ppglow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#009CDE" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-bnglow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#F3BA2F" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F3BA2F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-bank`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
        <linearGradient id={`${uid}-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${uid}-bill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="48%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`${uid}-water`} x1="0.25" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
        <filter id={`${uid}-drop`} x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#020617" floodOpacity="0.42" />
        </filter>
      </defs>

      {/* Smooth Cohesive Deep Indigo-to-Slate Backdrop */}
      <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
      <rect width="320" height="180" fill={color} fillOpacity="0.22" />
      <rect width="320" height="180" fill={`url(#${uid}-sheen)`} />
      <rect width="320" height="180" fill={`url(#${uid}-glow)`} />
      <path d="M155 0L320 0L320 180L218 180Z" fill="#FFFFFF" fillOpacity="0.035" />
      <circle cx="288" cy="18" r="96" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="288" cy="18" r="64" stroke="#E6D2A2" strokeOpacity="0.14" strokeWidth="1" />
      <line x1="0" y1="0.5" x2="320" y2="0.5" stroke="#FFFFFF" strokeOpacity="0.22" />

      {/* Realistic 3D Object Illustration (right side, clear of bottom-left title) */}
      <g filter={`url(#${uid}-drop)`}>
        {key.includes("paypal") ? (
          /* Vibrant layered banknotes + glowing 3D PayPal emblem tile + gleaming gold coins */
          <g transform="translate(180 48) scale(0.94)">
            <g transform="rotate(-11 58 46)">
              <rect x="6" y="16" width="106" height="58" rx="9" fill="#059669" stroke="#A7F3D0" strokeOpacity="0.65" strokeWidth="1.1" />
              <rect x="13" y="23" width="92" height="44" rx="5" stroke="#D1FAE5" strokeOpacity="0.45" strokeDasharray="3 2" />
            </g>
            <g transform="rotate(4 62 52)">
              <rect x="12" y="22" width="110" height="64" rx="10" fill={`url(#${uid}-bill)`} stroke="#ECFDF5" strokeOpacity="0.9" strokeWidth="1.2" />
              <rect x="19" y="29" width="96" height="50" rx="5.5" stroke="#FFFFFF" strokeOpacity="0.55" />
              <rect x="86" y="22" width="6.5" height="64" fill={`url(#${uid}-gold)`} fillOpacity="0.9" />
              <ellipse cx="58" cy="54" rx="15.5" ry="18.5" fill="#064E3B" fillOpacity="0.36" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.3" />
              <text x="58" y="60.5" textAnchor="middle" fontSize="18.5" fontWeight="900" fill="#FFFFFF" style={FONT}>$</text>
            </g>
            {/* Glowing 3D PayPal Icon Tile */}
            <circle cx="24" cy="77" r="34" fill={`url(#${uid}-ppglow)`} />
            <rect x="0" y="55" width="48" height="48" rx="14" fill="#DBEAFE" />
            <rect x="0" y="52" width="48" height="48" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.2" />
            <path d="M16 62.5H24.8C28.4 62.5 30.5 64.4 30 67.9C29.4 71.5 26.8 73.5 22.9 73.5H19.8L18.1 83.2H13.4L16 62.5Z" fill="#003087" />
            <path d="M19.6 66.8H26.6C29.7 66.8 31.5 68.4 31 71.5C30.4 74.8 28.1 76.6 24.8 76.6H22.1L20.6 85.2H16.7L19.6 66.8Z" fill="#009CDE" />
            {/* Stacked Gleaming Gold Coins */}
            <ellipse cx="105" cy="98" rx="17" ry="6.2" fill="#92400E" />
            <ellipse cx="105" cy="94" rx="17" ry="6.2" fill={`url(#${uid}-gold)`} stroke="#FEF9C3" strokeOpacity="0.6" strokeWidth="0.7" />
            <ellipse cx="105" cy="88.5" rx="17" ry="6.2" fill="#92400E" />
            <ellipse cx="105" cy="84.5" rx="17" ry="6.2" fill={`url(#${uid}-gold)`} stroke="#FEF9C3" strokeOpacity="0.8" strokeWidth="0.8" />
            <ellipse cx="105" cy="84.5" rx="10" ry="3.2" fill="#FEF9C3" fillOpacity="0.55" />
          </g>
        ) : key.includes("pearlpay") ? (
          /* Brightened Sapphire-Blue Bank Card & Crisp White Building Icon with Verified Badge */
          <g transform="translate(180 48) scale(0.94)">
            {/* Ambient Electric-Blue Glow */}
            <circle cx="68" cy="56" r="52" fill="#3B82F6" fillOpacity="0.24" />
            {/* Vibrant #3B82F6 Wire Card */}
            <rect x="14" y="18" width="106" height="74" rx="12" fill={`url(#${uid}-bank)`} stroke="#93C5FD" strokeOpacity="0.85" strokeWidth="1.3" />
            <rect x="14" y="30" width="106" height="13" fill="#1E3A8A" fillOpacity="0.55" />
            {/* Crisp White & Silver Account Details */}
            <rect x="25" y="51" width="20" height="14" rx="3" fill={`url(#${uid}-gold)`} stroke="#FEF9C3" strokeOpacity="0.7" strokeWidth="0.7" />
            <rect x="52" y="53" width="52" height="5.5" rx="2.75" fill="#FFFFFF" fillOpacity="0.92" />
            <rect x="52" y="63" width="36" height="4.5" rx="2.25" fill="#DBEAFE" fillOpacity="0.85" />
            {/* High-Contrast #FFFFFF & #3B82F6 Bank Building Tile */}
            <g transform="translate(0 44)">
              <rect x="0" y="3" width="54" height="52" rx="14" fill="#DBEAFE" />
              <rect x="0" y="0" width="54" height="52" rx="14" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.2" />
              <path d="M27 9.5L43.5 17.8V21.5H10.5V17.8L27 9.5Z" fill="#1D4ED8" />
              <circle cx="27" cy="16.8" r="2.2" fill="#FFFFFF" />
              <rect x="14.5" y="23.5" width="4.2" height="12.5" rx="1.3" fill="#3B82F6" />
              <rect x="24.9" y="23.5" width="4.2" height="12.5" rx="1.3" fill="#3B82F6" />
              <rect x="35.3" y="23.5" width="4.2" height="12.5" rx="1.3" fill="#3B82F6" />
              <rect x="10.5" y="38" width="33" height="4.2" rx="1.6" fill="#1E3A8A" />
            </g>
            {/* Aligned Emerald Checkmark Badge (clear of top-right < 30 min pill) */}
            <circle cx="108" cy="82" r="13" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M102.5 82L106.2 85.8L113.8 78.2" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : key.includes("visa") ? (
          /* Realistic Virtual Visa Prepaid EMV Smart-Card */
          <g transform="translate(178 40) rotate(-6 64 46)">
            <rect x="2" y="6" width="124" height="80" rx="11" fill="#1E40AF" stroke="#93C5FD" strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M2 22C42 18 78 34 126 14V86H2V22Z" fill="#172554" fillOpacity="0.55" />
            {/* Realistic Metallic EMV Chip */}
            <rect x="15" y="28" width="24" height="18" rx="3.5" fill={`url(#${uid}-gold)`} stroke="#FEF3C7" strokeOpacity="0.6" strokeWidth="0.7" />
            <path d="M15 34H39M15 40H39M23 28V46M31 28V46" stroke="#785315" strokeOpacity="0.55" strokeWidth="0.8" />
            {/* Contactless NFC */}
            <path d="M46 33a6 6 0 0 1 0 8M49.5 30.5a10 10 0 0 1 0 13M53 28a14 14 0 0 1 0 18" stroke="#DBEAFE" strokeOpacity="0.8" strokeWidth="1.4" strokeLinecap="round" />
            {/* Embossed Digits & Visa Wordmark */}
            <text x="15" y="61" fontSize="9.5" letterSpacing="1.6" fontWeight="700" fill="#E2E8F0" style={FONT}>4829 •••• 9014</text>
            <text x="86" y="77" fontSize="14" fontStyle="italic" fontWeight="900" fill="#FFFFFF" style={FONT}>VISA</text>
            <path d="M84 67L90 67L88 69.5Z" fill="#F7B600" />
          </g>
        ) : key.includes("mastercard") ? (
          /* Realistic Luxury Prestige Mastercard with Metallic Chip & Interlocking Circles */
          <g transform="translate(178 40) rotate(-6 64 46)">
            <rect x="2" y="6" width="124" height="80" rx="11" fill="#1C1917" stroke={`url(#${uid}-gold)`} strokeWidth="1.3" />
            <path d="M2 58C46 44 84 66 126 42V86H2V58Z" fill="#292524" />
            {/* Realistic Metallic EMV Chip */}
            <rect x="15" y="27" width="24" height="18" rx="3.5" fill={`url(#${uid}-gold)`} />
            <path d="M15 33H39M15 39H39M23 27V45M31 27V45" stroke="#785315" strokeOpacity="0.55" strokeWidth="0.8" />
            <ellipse cx="104" cy="24" rx="11" ry="7" fill={`url(#${uid}-silver)`} fillOpacity="0.35" />
            <text x="15" y="60" fontSize="9.5" letterSpacing="1.5" fontWeight="700" fill="#FDE68A" fillOpacity="0.9" style={FONT}>5412 •••• 8830</text>
            <circle cx="93" cy="70" r="10" fill="#EB001B" />
            <circle cx="105" cy="70" r="10" fill="#F79E1B" />
            <path d="M99 62.2A10 10 0 0 1 103 70A10 10 0 0 1 99 77.8A10 10 0 0 1 95 70A10 10 0 0 1 99 62.2Z" fill="#FF5F00" />
          </g>
        ) : key.includes("amazon") ? (
          /* Realistic Matte-Obsidian Amazon Gift Card & 3D Smile Parcel */
          <g transform="translate(182 36)">
            <g transform="rotate(-7 58 46)">
              <rect x="6" y="14" width="110" height="70" rx="11" fill="#1F2937" stroke="#4B5563" strokeWidth="1.2" />
              <rect x="6" y="43" width="110" height="8" fill={`url(#${uid}-gold)`} fillOpacity="0.35" />
              <path d="M30 56C46 68 74 68 92 55" stroke="#FF9900" strokeWidth="3.8" strokeLinecap="round" />
              <path d="M86 52.5L94.5 54.2L91.5 62" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="20" y="26" width="38" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
              <text x="86" y="33" fontSize="11" fontWeight="800" fill="#FBBF24" style={FONT}>$50</text>
            </g>
            {/* 3D Mini Gift Box Corner */}
            <rect x="2" y="62" width="36" height="30" rx="5" fill="#D97706" stroke="#FDE68A" strokeOpacity="0.6" />
            <rect x="0" y="56" width="40" height="9" rx="3" fill="#F59E0B" />
            <rect x="17.5" y="56" width="5" height="36" fill="#111827" />
          </g>
        ) : key.includes("apple") ? (
          /* Realistic Frosted Titanium Apple Gift Card & Iridescent Medallion */
          <g transform="translate(186 34)">
            <g transform="rotate(6 56 50)">
              <rect x="10" y="10" width="100" height="78" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
              <rect x="20" y="20" width="30" height="5" rx="2.5" fill="#94A3B8" />
              <circle cx="60" cy="52" r="21" fill="#0F172A" />
              <path
                d="M64.2 49.4C64.2 46.7 66.4 45.2 66.5 45.1C65.2 43.2 63.2 43 62.5 42.9C60.8 42.7 59.1 43.9 58.2 43.9C57.3 43.9 56 42.9 54.5 42.9C52.6 42.9 50.8 44 49.9 45.7C47.9 49.2 49.4 54.4 51.3 57.2C52.3 58.5 53.4 60.1 54.9 60C56.3 59.9 56.9 59.1 58.6 59.1C60.3 59.1 60.7 60 62.3 60C63.9 60 64.8 58.6 65.8 57.2C66.9 55.6 67.3 54 67.3 53.9C67.2 53.8 64.2 52.7 64.2 49.4Z"
                fill={`url(#${uid}-silver)`}
              />
              <path
                d="M61.4 41C62.2 40 62.7 38.6 62.5 37.3C61.4 37.4 59.9 38.1 59.1 39.1C58.4 39.9 57.8 41.3 58 42.6C59.3 42.7 60.6 42 61.4 41Z"
                fill={`url(#${uid}-gold)`}
              />
            </g>
          </g>
        ) : key.includes("starbucks") ? (
          /* Realistic 3D Starbucks Reserve Porcelain Cup, Crema Swirl & Gold Star Medallion */
          <g transform="translate(194 26)">
            {/* Steam wisps */}
            <path d="M46 22C42 15 50 10 46 3" stroke="#A7F3D0" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M62 20C58 13 66 8 62 1" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
            {/* Cup Sleeve & Body */}
            <path d="M28 38H80L73 114C72.5 119 68.5 122 63.5 122H44.5C39.5 122 35.5 119 35 114L28 38Z" fill="#F8FAFC" />
            <path d="M30.5 62H77.5L75 92H33L30.5 62Z" fill="#00704A" />
            {/* Lid */}
            <rect x="23" y="30" width="62" height="10" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
            <rect x="27" y="25" width="54" height="6" rx="3" fill="#E2E8F0" />
            {/* Reserve Gold Star Seal */}
            <circle cx="54" cy="77" r="11" fill="#064E3B" stroke={`url(#${uid}-gold)`} strokeWidth="1.8" />
            <path d={starPath(54, 77, 6)} fill={`url(#${uid}-gold)`} />
          </g>
        ) : key.includes("spotify") ? (
          /* Realistic 3D Vinyl Record + Glossy Green Acoustic Badge */
          <g transform="translate(184 30)">
            <circle cx="70" cy="60" r="46" fill="#090D16" stroke="#334155" strokeWidth="1.2" />
            <circle cx="70" cy="60" r="37" stroke="#1E293B" strokeWidth="1" />
            <circle cx="70" cy="60" r="29" stroke="#1E293B" strokeWidth="1" />
            <circle cx="70" cy="60" r="16" fill="#1ED760" />
            <circle cx="70" cy="60" r="4.5" fill="#090D16" />
            {/* Acoustic Wave Badge */}
            <circle cx="28" cy="78" r="24" fill="#1ED760" stroke="#BBF7D0" strokeOpacity="0.6" strokeWidth="1.2" />
            <path d="M16 72.5C24.5 70 33.8 70.6 40.5 74.2" stroke="#052E16" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M18 79.5C24.8 77.5 32.4 78.1 38 81.2" stroke="#052E16" strokeWidth="3.1" strokeLinecap="round" />
            <path d="M20 86C25.4 84.5 31.2 85 35.6 87.4" stroke="#052E16" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ) : key.includes("uber") ? (
          /* Realistic Obsidian Mobility & Eats Pass Card with Live 3D Route Pin */
          <g transform="translate(182 34)">
            <rect x="8" y="16" width="110" height="76" rx="14" fill="#18181B" stroke="#3F3F46" strokeWidth="1.2" />
            <path d="M18 72C40 48 64 78 98 38" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
            <circle cx="32" cy="60" r="5" fill="#FFFFFF" />
            {/* 3D Map Pin */}
            <path
              d="M96 18C87.7 18 81 24.7 81 33C81 44.2 96 58 96 58C96 58 111 44.2 111 33C111 24.7 104.3 18 96 18Z"
              fill={`url(#${uid}-gold)`}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <circle cx="96" cy="33" r="5.5" fill="#111827" />
          </g>
        ) : key.includes("target") ? (
          /* Realistic Glossy Target Gift Card & 3D Bullseye */
          <g transform="translate(184 34)">
            <g transform="rotate(-6 58 50)">
              <rect x="8" y="16" width="108" height="72" rx="12" fill="#FFFFFF" />
              <circle cx="76" cy="52" r="24" fill="#CC0000" />
              <circle cx="76" cy="52" r="15.5" fill="#FFFFFF" />
              <circle cx="76" cy="52" r="7.5" fill="#CC0000" />
              <rect x="20" y="28" width="28" height="6" rx="3" fill="#CC0000" />
            </g>
          </g>
        ) : key.includes("water") ? (
          /* Realistic Refractive 3D Crystal Water Droplet & Ripples */
          <g transform="translate(194 26)">
            <ellipse cx="56" cy="114" rx="42" ry="9" stroke="#BAE6FD" strokeOpacity="0.55" strokeWidth="1.5" />
            <ellipse cx="56" cy="114" rx="26" ry="5" stroke="#E0F2FE" strokeOpacity="0.75" strokeWidth="1.5" />
            <path
              d="M56 12C56 12 24 52 24 76C24 94.2 38.3 108 56 108C73.7 108 88 94.2 88 76C88 52 56 12 56 12Z"
              fill={`url(#${uid}-water)`}
              stroke="#E0F2FE"
              strokeOpacity="0.75"
              strokeWidth="1.4"
            />
            <path
              d="M37 72C36 83 43 93 54 96"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <ellipse cx="44" cy="52" rx="5" ry="9" transform="rotate(22 44 52)" fill="#FFFFFF" fillOpacity="0.55" />
          </g>
        ) : key.includes("binance") ? (
          /* Luminous 3D Golden Binance Coin & Glowing Circular Orbits */
          <g transform="translate(184 44) scale(0.92)">
            {/* Vibrant #F3BA2F Radial Golden Glow */}
            <circle cx="64" cy="60" r="58" fill={`url(#${uid}-bnglow)`} />
            {/* Outer & Inner Luminous Circular Orbits */}
            <circle cx="64" cy="60" r="52" stroke="#F3BA2F" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 5" />
            <circle cx="64" cy="60" r="44" stroke="#FDE047" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="17" cy="38" r="3" fill="#FDE047" />
            <circle cx="112" cy="80" r="3.5" fill="#F3BA2F" />
            <circle cx="96" cy="18" r="2.5" fill="#FEF08A" />
            {/* 3D Minted Gold Beveled Coin Medallion */}
            <circle cx="64" cy="63" r="38" fill="#92400E" />
            <circle cx="64" cy="59" r="38" fill={`url(#${uid}-gold)`} stroke="#FEF9C3" strokeWidth="1.6" />
            <circle cx="64" cy="59" r="31" fill="#111827" stroke="#F3BA2F" strokeOpacity="0.7" strokeWidth="1.2" />
            {/* High-Contrast Faceted #F3BA2F Binance Emblem */}
            <path d="M64 34L73.5 43.5L56.5 60.5L47 51L64 34Z" fill="#F3BA2F" />
            <path d="M79.5 49.5L89 59L64 84L39 59L48.5 49.5L64 65L79.5 49.5Z" fill="#F3BA2F" />
            <path d="M36.5 55.5L43 62L36.5 68.5L30 62L36.5 55.5Z" fill="#FEF08A" />
            <path d="M91.5 55.5L98 62L91.5 68.5L85 62L91.5 55.5Z" fill="#FEF08A" />
            <path d="M64 52.5L70.5 59L64 65.5L57.5 59L64 52.5Z" fill="#FEF08A" />
          </g>
        ) : key.includes("bitcoin") ? (
          /* Realistic 3D Minted Gold Bitcoin Medallion & Stacked Coins */
          <g transform="translate(182 30)">
            <ellipse cx="94" cy="96" rx="22" ry="7" fill="#B45309" />
            <ellipse cx="94" cy="91" rx="22" ry="7" fill="#F59E0B" />
            <ellipse cx="94" cy="85" rx="22" ry="7" fill="#B45309" />
            <ellipse cx="94" cy="80" rx="22" ry="7" fill="#FBBF24" />
            <circle cx="56" cy="58" r="42" fill="#D97706" />
            <circle cx="56" cy="54" r="42" fill="#F7931A" stroke="#FDE68A" strokeWidth="2" />
            <circle cx="56" cy="54" r="33" stroke="#FEF3C7" strokeOpacity="0.55" strokeDasharray="3 3" />
            <path
              d="M67 49.5C67.8 44.2 63.7 41.3 58.1 39.4L59.9 32.1L55.5 31L53.7 38.1L50.2 37.2L52 30.1L47.6 29L45.8 36.2L36.8 34L35.6 38.7C35.6 38.7 38.9 39.5 38.8 39.6C40.6 40 40.9 41.2 40.8 42.1L36.5 59.5C36.2 60.2 35.6 61.3 33.6 60.8L30.5 60L28.5 65L37 67.1L35.2 74.4L39.6 75.5L41.4 68.2L44.9 69.1L43.1 76.4L47.5 77.5L49.3 70.1C57.1 71.6 63.3 71 65.9 63.5C68 57.6 65.8 54.1 61.7 52.1C64.6 51.4 66.6 49.9 67 49.5ZM59.5 61.2C58 67.2 48.1 64 44.8 63.2L47.4 52.8C50.7 53.6 61.1 55.2 59.5 61.2ZM61 48.6C59.7 54 51.4 51.3 48.7 50.6L51.1 41.1C53.8 41.8 62.4 43.1 61 48.6Z"
              fill="#FFFFFF"
            />
          </g>
        ) : key.includes("litecoin") ? (
          /* Realistic 3D Brushed Silver-Blue Litecoin Medallion */
          <g transform="translate(184 32)">
            <circle cx="62" cy="60" r="42" fill="#1E3A8A" />
            <circle cx="62" cy="56" r="42" fill="#345D9D" stroke="#BFDBFE" strokeWidth="1.8" />
            <circle cx="62" cy="56" r="33" stroke="#DBEAFE" strokeOpacity="0.4" strokeWidth="1.2" />
            <path d="M55 32H65L59.4 53.5L66 51L64.4 57L57.8 59.5L55.1 69.6H77.4L75.4 77.6H43L47.5 61.2L42.3 63.1L43.9 57.1L49.1 55.2L55 32Z" fill="#FFFFFF" />
            <circle cx="96" cy="24" r="9" fill={`url(#${uid}-silver)`} fillOpacity="0.85" />
          </g>
        ) : key.includes("tron") ? (
          /* Realistic 3D Faceted Crimson TRON Crystal Prism */
          <g transform="translate(184 30)">
            <circle cx="62" cy="60" r="44" fill="#450A0A" fillOpacity="0.65" stroke="#FCA5A5" strokeOpacity="0.3" />
            <path d="M30 28L86 38L96 47L56 96L30 28Z" fill="#EF0027" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" />
            <path d="M30 28L71 49L56 96L30 28Z" fill="#B91C1C" fillOpacity="0.85" />
            <path d="M30 28L86 38L71 49L30 28Z" fill="#F87171" fillOpacity="0.7" />
            <path d="M86 38L96 47L71 49L86 38Z" fill="#FCA5A5" fillOpacity="0.8" />
            <path d="M71 49L96 47L56 96L71 49Z" fill="#991B1B" fillOpacity="0.9" />
          </g>
        ) : key.includes("tree") ? (
          /* Realistic Multi-Layered Botanical Forest Canopy & Golden Sun */
          <g transform="translate(190 26)">
            <circle cx="84" cy="28" r="14" fill={`url(#${uid}-gold)`} fillOpacity="0.9" />
            <ellipse cx="58" cy="116" rx="40" ry="8" fill="#052E16" fillOpacity="0.45" />
            <path d="M36 48L54 74H20L36 48Z" fill="#15803D" />
            <path d="M36 64L58 94H14L36 64Z" fill="#166534" />
            <rect x="33.5" y="94" width="5" height="18" rx="2" fill="#78350F" />
            <path d="M64 24L88 58H76L94 84H34L52 58H40L64 24Z" fill={`url(#${uid}-leaf)`} stroke="#BBF7D0" strokeOpacity="0.5" />
            <rect x="60.5" y="84" width="7" height="28" rx="2.5" fill="#78350F" />
          </g>
        ) : (
          /* Fallback realistic embossed metallic card tailored to category */
          <g transform="translate(180 40) rotate(-6 64 46)">
            <rect
              x="4"
              y="8"
              width="120"
              height="76"
              rx="12"
              fill={
                category === "cash"
                  ? `url(#${uid}-bill)`
                  : category === "donations"
                    ? `url(#${uid}-water)`
                    : `url(#${uid}-gold)`
              }
            />
            <rect x="18" y="28" width="24" height="18" rx="3.5" fill="#FFFFFF" fillOpacity="0.65" />
            <rect x="18" y="58" width="68" height="7" rx="3.5" fill="#111827" fillOpacity="0.4" />
          </g>
        )}
      </g>
    </svg>
  );
}

export function RewardFanArt({ className, title }: ArtProps) {
  const shadow = useSvgId("fan");
  const gold = useSvgId("fan-gold");
  const indigo = useSvgId("fan-indigo");
  return (
    <svg viewBox="0 0 560 240" fill="none" className={cn("h-auto w-full", className)} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={14} blur={14} opacity={0.12} />
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.goldLight} />
          <stop offset="55%" stopColor={C.gold} />
          <stop offset="100%" stopColor={C.goldDeep} />
        </linearGradient>
        <linearGradient id={indigo} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.indigoSoft} />
          <stop offset="100%" stopColor={C.indigo} />
        </linearGradient>
      </defs>
      <g transform="rotate(-9 170 126)" filter={`url(#${shadow})`}>
        <rect x="74" y="62" width="196" height="122" rx="18" fill={`url(#${gold})`} />
        <rect x="94" y="86" width="32" height="22" rx="5" fill={C.white} fillOpacity="0.4" />
        <rect x="94" y="146" width="84" height="8" rx="4" fill={C.ink} fillOpacity="0.3" />
      </g>
      <g transform="rotate(9 390 126)" filter={`url(#${shadow})`}>
        <rect x="290" y="62" width="196" height="122" rx="18" fill={C.white} stroke={C.line} strokeWidth="1.5" />
        <rect x="310" y="86" width="32" height="22" rx="5" fill={C.mist} stroke={C.line} />
        <rect x="310" y="146" width="96" height="8" rx="4" fill={C.indigo} fillOpacity="0.2" />
        <circle cx="454" cy="94" r="10" fill={C.gold} fillOpacity="0.35" />
      </g>
      <g filter={`url(#${shadow})`}>
        <rect x="176" y="44" width="208" height="134" rx="20" fill={`url(#${indigo})`} stroke={C.gold} strokeOpacity="0.5" strokeWidth="1.5" />
        <rect x="198" y="68" width="36" height="26" rx="6" fill={C.gold} />
        <path d="M198 81h36M216 68v26" stroke={C.goldDeep} strokeWidth="1.2" />
        <circle cx="344" cy="80" r="12" fill={C.white} fillOpacity="0.15" />
        <circle cx="356" cy="80" r="12" fill={C.gold} fillOpacity="0.8" />
        <rect x="198" y="134" width="112" height="8" rx="4" fill={C.white} fillOpacity="0.85" />
        <rect x="198" y="150" width="64" height="6" rx="3" fill={C.gold} fillOpacity="0.85" />
      </g>
      <path d={starPath(510, 40, 9)} fill={C.gold} />
      <path d={starPath(52, 52, 6)} fill={C.gold} opacity="0.6" />
      <circle cx="520" cy="200" r="4" fill={C.indigo} opacity="0.2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison, phone, support, level, success, empty, 404              */
/* ------------------------------------------------------------------ */

export function ShieldArt({ className, title }: ArtProps) {
  const gold = useSvgId("shield-gold");
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} {...a11y(title)}>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.goldLight} />
          <stop offset="100%" stopColor={C.gold} />
        </linearGradient>
      </defs>
      <path
        d="M80 26L120 42V76C120 102 102 122 80 132C58 122 40 102 40 76V42L80 26Z"
        fill={C.mist}
        stroke={`url(#${gold})`}
        strokeWidth="3.5"
      />
      <path d="M80 40L108 51V75C108 94 95 109 80 116C65 109 52 94 52 75V51L80 40Z" fill={C.indigo} />
      <path d="M68 78L77 87L93 70" stroke={C.gold} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneArt({ className, title }: ArtProps) {
  const shadow = useSvgId("phone-shadow");
  const card = useSvgId("phone-card");
  const grad = useSvgId("phone-grad");
  return (
    <svg viewBox="0 0 320 540" fill="none" className={className} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={24} blur={22} opacity={0.16} />
        <Shadow id={card} dy={6} blur={8} opacity={0.06} />
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.indigoSoft} />
          <stop offset="100%" stopColor={C.indigo} />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="512" rx="96" ry="12" fill={C.ink} fillOpacity="0.07" />
      <g filter={`url(#${shadow})`}>
        <rect x="38" y="22" width="244" height="464" rx="44" fill={C.ink} />
        <rect x="45" y="29" width="230" height="450" rx="37" fill={C.white} />
      </g>
      <rect x="124" y="42" width="72" height="14" rx="7" fill={C.ink} />
      <circle cx="74" cy="84" r="12" fill={C.indigo} />
      <circle cx="74" cy="84" r="5" fill={C.white} />
      <rect x="94" y="79" width="66" height="10" rx="5" fill={C.ink} fillOpacity="0.15" />
      <rect x="204" y="72" width="52" height="24" rx="12" fill={C.mist} stroke={C.line} />
      <circle cx="218" cy="84" r="5" fill={C.gold} />

      <rect x="60" y="110" width="200" height="98" rx="20" fill={`url(#${grad})`} />
      <circle cx="248" cy="118" r="44" fill={C.white} fillOpacity="0.06" />
      <text x="78" y="138" fontSize="10" fill={C.white} fillOpacity="0.7" style={FONT}>
        Available balance
      </text>
      <text x="78" y="168" fontSize="28" fontWeight="800" fill={C.white} style={FONT}>
        $24.80
      </text>
      <rect x="78" y="184" width="164" height="6" rx="3" fill={C.white} fillOpacity="0.18" />
      <rect x="78" y="184" width="118" height="6" rx="3" fill={C.gold} />

      {[
        { y: 224, pay: "$3.29", w: 108, gold: true },
        { y: 316, pay: "$1.85", w: 88, gold: false },
      ].map((c) => (
        <g key={c.y}>
          <g filter={`url(#${card})`}>
            <rect x="60" y={c.y} width="200" height="80" rx="16" fill={C.white} stroke={C.line} />
          </g>
          <text x="76" y={c.y + 32} fontSize="19" fontWeight="800" fill={C.ink} style={FONT}>
            {c.pay}
          </text>
          <rect
            x="196"
            y={c.y + 16}
            width="48"
            height="20"
            rx="10"
            fill={c.gold ? C.goldTint : C.mist}
            stroke={c.gold ? C.gold : C.line}
            strokeOpacity={c.gold ? 0.6 : 1}
          />
          <rect x="76" y={c.y + 44} width="36" height="3" rx="1.5" fill={C.gold} />
          <rect x="76" y={c.y + 56} width={c.w} height="8" rx="4" fill={C.mist} stroke={C.line} />
        </g>
      ))}

      <rect x="60" y="412" width="200" height="46" rx="16" fill={C.indigo} />
      {[96, 138, 182, 224].map((cx, i) => (
        <circle key={cx} cx={cx} cy="435" r="5.5" fill={i === 0 ? C.gold : C.white} fillOpacity={i === 0 ? 1 : 0.45} />
      ))}
    </svg>
  );
}

export function SupportArt({ className, title }: ArtProps) {
  const shadow = useSvgId("support");
  return (
    <svg viewBox="0 0 300 220" fill="none" className={className} {...a11y(title)}>
      <defs>
        <Shadow id={shadow} dy={12} blur={14} opacity={0.1} />
      </defs>
      <circle cx="150" cy="112" r="98" fill={C.indigoTint} />
      <circle cx="150" cy="112" r="98" stroke={C.white} strokeWidth="2" strokeDasharray="2 8" />
      <path d="M72 126L64 152L96 126" fill={C.white} stroke={C.line} strokeLinejoin="round" />
      <g filter={`url(#${shadow})`}>
        <rect x="40" y="46" width="162" height="84" rx="22" fill={C.white} stroke={C.line} />
      </g>
      <rect x="62" y="68" width="100" height="8" rx="4" fill={C.ink} opacity="0.75" />
      <rect x="62" y="86" width="120" height="6" rx="3" fill={C.slate} opacity="0.55" />
      <rect x="62" y="100" width="82" height="6" rx="3" fill={C.slate} opacity="0.55" />
      <path d="M238 172L250 196L218 172" fill={C.indigo} />
      <g filter={`url(#${shadow})`}>
        <rect x="136" y="118" width="128" height="58" rx="20" fill={C.indigo} />
      </g>
      {[172, 192, 212].map((cx, i) => (
        <circle key={cx} cx={cx} cy="147" r="5" fill={C.gold} opacity={1 - i * 0.28} />
      ))}
      <circle cx="244" cy="60" r="24" fill={C.white} stroke={C.line} />
      <circle cx="244" cy="54" r="7.5" fill={C.indigo} />
      <path d="M229 75a15 10 0 0 1 30 0z" fill={C.indigo} />
      <circle cx="261" cy="43" r="7" fill={C.emerald} stroke={C.white} strokeWidth="2.5" />
      <path d={starPath(42, 36, 8)} fill={C.gold} />
      <path d={starPath(278, 150, 5)} fill={C.gold} opacity="0.6" />
      <circle cx="30" cy="170" r="3" fill={C.indigo} opacity="0.3" />
    </svg>
  );
}

export function LevelArt({ className, title }: ArtProps) {
  const gold = useSvgId("level-gold");
  return (
    <svg viewBox="0 0 240 200" fill="none" className={className} {...a11y(title)}>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.goldLight} />
          <stop offset="55%" stopColor={C.gold} />
          <stop offset="100%" stopColor={C.goldDeep} />
        </linearGradient>
      </defs>
      <circle cx="120" cy="100" r="88" stroke={C.white} strokeOpacity="0.12" strokeDasharray="4 7" />
      <circle cx="120" cy="100" r="64" fill={C.white} fillOpacity="0.05" />
      <path d="M98 128L82 184L104 172L116 192L130 140Z" fill={C.indigoMid} />
      <path d="M142 128L158 184L136 172L124 192L110 140Z" fill={C.gold} fillOpacity="0.85" />
      <circle cx="120" cy="98" r="46" fill={`url(#${gold})`} />
      <circle cx="120" cy="98" r="36" stroke={C.goldLight} strokeWidth="2" />
      <path d={starPath(120, 98, 20)} fill={C.indigo} />
      <path d={starPath(38, 46, 7)} fill={C.white} opacity="0.7" />
      <path d={starPath(204, 38, 9)} fill={C.gold} />
      <path d={starPath(210, 150, 5)} fill={C.white} opacity="0.5" />
      <circle cx="30" cy="140" r="3" fill={C.gold} opacity="0.7" />
      <circle cx="186" cy="88" r="2.5" fill={C.white} opacity="0.5" />
    </svg>
  );
}

export function SuccessArt({ className, title }: ArtProps) {
  const confetti: [number, number, number, number, number, string][] = [
    [34, 30, 10, 4, 20, C.gold],
    [62, 14, 8, 4, -30, C.indigo],
    [150, 18, 10, 4, 40, C.gold],
    [172, 46, 8, 4, -15, C.indigoMid],
    [24, 92, 8, 4, 60, C.indigoMid],
    [168, 104, 10, 4, -50, C.gold],
    [140, 128, 6, 4, 10, C.indigo],
    [52, 124, 6, 4, -20, C.gold],
  ];
  return (
    <svg viewBox="0 0 200 144" fill="none" className={className} {...a11y(title)}>
      {confetti.map(([x, y, w, h, rot, color]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="1.5"
          fill={color}
          transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}
        />
      ))}
      <circle cx="100" cy="72" r="42" fill={C.goldTint} />
      <circle cx="100" cy="72" r="29" fill={C.gold} />
      <path d="M88 72L96 80L113 63" stroke={C.white} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={starPath(120, 26, 5)} fill={C.gold} />
      <circle cx="80" cy="128" r="2.5" fill={C.indigo} opacity="0.4" />
    </svg>
  );
}

export function EmptyArt({
  variant,
  className,
  title,
}: ArtProps & { variant: "wallet" | "search" | "inbox" | "surveys" }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" className={className} {...a11y(title)}>
      <ellipse cx="100" cy="134" rx="64" ry="8" fill={C.mist} />
      <circle cx="34" cy="40" r="4" fill={C.goldTint} stroke={C.gold} strokeOpacity="0.5" />
      <path d={starPath(168, 30, 7)} fill={C.gold} />
      <circle cx="164" cy="106" r="3" fill={C.indigo} opacity="0.2" />

      {variant === "wallet" && (
        <>
          <rect x="58" y="32" width="84" height="52" rx="10" fill={C.mist} stroke={C.line} strokeWidth="1.5" />
          <rect x="70" y="42" width="34" height="5" rx="2.5" fill={C.gold} />
          <rect x="44" y="56" width="112" height="70" rx="16" fill={C.white} stroke={C.line} strokeWidth="1.5" />
          <rect x="124" y="80" width="40" height="24" rx="12" fill={C.indigo} />
          <circle cx="136" cy="92" r="4.5" fill={C.gold} />
        </>
      )}

      {variant === "search" && (
        <>
          <circle cx="90" cy="70" r="34" fill={C.white} stroke={C.indigo} strokeWidth="6" />
          <circle cx="90" cy="70" r="22" fill={C.mist} />
          <path d="M115 95L140 120" stroke={C.indigo} strokeWidth="10" strokeLinecap="round" />
          <path d="M83 63a8 8 0 1 1 10 8v5" stroke={C.gold} strokeWidth="4" strokeLinecap="round" />
          <circle cx="93" cy="84" r="2.6" fill={C.gold} />
        </>
      )}

      {variant === "inbox" && (
        <>
          <rect x="70" y="28" width="60" height="42" rx="6" fill={C.indigoTint} stroke={C.indigo} strokeOpacity="0.3" />
          <path d="M70 32l30 20 30-20" stroke={C.indigo} strokeOpacity="0.45" strokeWidth="1.5" />
          <path
            d="M40 84L58 50H142L160 84V118A8 8 0 0 1 152 126H48A8 8 0 0 1 40 118Z"
            fill={C.white}
            stroke={C.line}
            strokeWidth="1.5"
          />
          <path d="M40 84H76L84 96H116L124 84H160" stroke={C.line} strokeWidth="1.5" />
          <rect x="88" y="104" width="24" height="5" rx="2.5" fill={C.gold} />
        </>
      )}

      {variant === "surveys" && (
        <>
          <rect x="62" y="30" width="76" height="96" rx="12" fill={C.white} stroke={C.line} strokeWidth="1.5" />
          <rect x="84" y="22" width="32" height="16" rx="6" fill={C.gold} />
          {[58, 80, 102].map((y, i) => (
            <g key={y}>
              {i < 2 ? (
                <>
                  <circle cx="80" cy={y} r="6" fill={C.indigo} />
                  <path d={`M77 ${y}l2 2 4-4`} stroke={C.white} strokeWidth="1.6" strokeLinecap="round" />
                </>
              ) : (
                <circle cx="80" cy={y} r="5.5" stroke={C.slate} />
              )}
              <rect x="92" y={y - 2.5} width="34" height="5" rx="2.5" fill={C.ink} opacity="0.25" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function NotFoundArt({ className, title }: ArtProps) {
  const grad = useSvgId("nf-grad");
  return (
    <svg viewBox="0 0 360 220" fill="none" className={className} {...a11y(title)}>
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.indigoSoft} />
          <stop offset="100%" stopColor={C.indigo} />
        </linearGradient>
      </defs>
      <text x="72" y="160" fontSize="150" fontWeight="900" fill={C.indigo} textAnchor="middle" style={FONT}>
        4
      </text>
      <text x="288" y="160" fontSize="150" fontWeight="900" fill={C.indigo} textAnchor="middle" style={FONT}>
        4
      </text>
      <circle cx="180" cy="108" r="58" fill={C.indigoTint} />
      <circle cx="180" cy="108" r="40" fill={`url(#${grad})`} />
      <circle cx="166" cy="96" r="8" fill={C.white} fillOpacity="0.12" />
      <circle cx="194" cy="122" r="5" fill={C.white} fillOpacity="0.12" />
      <ellipse
        cx="180"
        cy="108"
        rx="74"
        ry="18"
        stroke={C.gold}
        strokeWidth="5"
        transform="rotate(-16 180 108)"
      />
      <circle cx="248" cy="86" r="6" fill={C.gold} />
      <path d={starPath(130, 28, 7)} fill={C.gold} />
      <path d={starPath(242, 192, 5)} fill={C.gold} opacity="0.6" />
      <circle cx="110" cy="196" r="3" fill={C.indigo} opacity="0.3" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Store Badges (Apple App Store & Google Play)                        */
/* ------------------------------------------------------------------ */

export function AppleStoreLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn("h-7 w-7 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M19.8 14.7C19.8 11.9 22.1 10.5 22.2 10.4C20.9 8.5 18.9 8.2 18.2 8.1C16.5 7.9 14.8 9.1 14 9.1C13.1 9.1 11.8 8.1 10.4 8.1C8.6 8.1 6.9 9.2 6 10.8C4.1 14.2 5.5 19.3 7.3 22C8.2 23.3 9.3 24.8 10.7 24.7C12.1 24.6 12.6 23.8 14.3 23.8C15.9 23.8 16.4 24.7 17.8 24.7C19.3 24.7 20.2 23.3 21.1 22C22.2 20.4 22.6 18.9 22.6 18.8C22.5 18.7 19.8 17.7 19.8 14.7Z"
        fill="#FFFFFF"
      />
      <path
        d="M17.1 6.4C17.8 5.5 18.3 4.2 18.2 3C17.1 3.1 15.7 3.8 14.9 4.7C14.2 5.5 13.6 6.8 13.8 8C15 8.1 16.3 7.4 17.1 6.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GooglePlayLogo({ className }: { className?: string }) {
  const uid = useSvgId("gplay");
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn("h-7 w-7 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-b`} x1="14" y1="3" x2="3" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00A0FF" />
          <stop offset="100%" stopColor="#00E3FF" />
        </linearGradient>
        <linearGradient id={`${uid}-y`} x1="25" y1="14" x2="4" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE000" />
          <stop offset="100%" stopColor="#FF9C00" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="18" y1="14" x2="3" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3A44" />
          <stop offset="100%" stopColor="#C31162" />
        </linearGradient>
        <linearGradient id={`${uid}-g`} x1="5" y1="2" x2="17" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#32A071" />
          <stop offset="100%" stopColor="#00F076" />
        </linearGradient>
      </defs>
      {/* Left cyan-blue triangle */}
      <path
        d="M4.6 3.5C4.2 3.9 4 4.5 4 5.3V22.7C4 23.5 4.2 24.1 4.6 24.5L4.7 24.6L16.3 14.3V14V13.7L4.7 3.4L4.6 3.5Z"
        fill={`url(#${uid}-b)`}
      />
      {/* Right amber-gold diamond tip */}
      <path
        d="M20.1 17.8L16.3 14.3V14V13.7L20.1 10.2L20.2 10.3L24.8 12.8C26.1 13.5 26.1 14.5 24.8 15.2L20.2 17.7L20.1 17.8Z"
        fill={`url(#${uid}-y)`}
      />
      {/* Bottom coral-red facet */}
      <path
        d="M20.2 17.7L16.3 14L4.6 24.5C5.1 24.9 5.8 25 6.7 24.5L20.2 17.7Z"
        fill={`url(#${uid}-r)`}
      />
      {/* Top emerald-green facet */}
      <path
        d="M20.2 10.3L6.7 3.5C5.8 3 5.1 3.1 4.6 3.5L16.3 14L20.2 10.3Z"
        fill={`url(#${uid}-g)`}
      />
    </svg>
  );
}
