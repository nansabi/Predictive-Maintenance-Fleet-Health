"use client";

import { SUITS, useThemeStore } from "@/store/useThemeStore";

export function FallbackBackdrop() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none cyber-grid overflow-hidden"
    >
      <svg
        className="h-full w-full opacity-35"
        viewBox="0 0 1200 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="webCore" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor={suit.primary} stopOpacity="0.4" />
            <stop offset="60%" stopColor={suit.accent} stopOpacity="0.14" />
            <stop offset="100%" stopColor={suit.bg} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="600" cy="370" r="280" fill="url(#webCore)" />
        <g stroke={suit.primary} strokeOpacity="0.22" strokeWidth="1">
          <circle cx="600" cy="370" r="90" />
          <circle cx="600" cy="370" r="180" stroke={suit.accent} />
          <circle cx="600" cy="370" r="270" />
          <line x1="600" y1="70" x2="600" y2="670" />
          <line x1="300" y1="370" x2="900" y2="370" stroke={suit.accent} />
          <line x1="390" y1="160" x2="810" y2="580" />
          <line x1="810" y1="160" x2="390" y2="580" stroke={suit.accent} />
        </g>
      </svg>
    </div>
  );
}
