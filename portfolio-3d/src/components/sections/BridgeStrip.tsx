"use client";

import { SUITS, useThemeStore } from "@/store/useThemeStore";

export function BridgeStrip() {
  const suitId = useThemeStore((s) => s.suitId);
  const sfxEnabled = useThemeStore((s) => s.sfxEnabled);
  const suit = SUITS[suitId];

  return (
    <div className="relative z-20 -mt-6 px-6 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="relative bg-[#0c0c18] border border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-widest">
          {/* Corner Brackets */}
          <span
            className="absolute top-0 left-0 h-2 w-2 border-t border-l"
            style={{ borderColor: suit.primary }}
          />
          <span
            className="absolute bottom-0 right-0 h-2 w-2 border-b border-r"
            style={{ borderColor: suit.primary }}
          />

          {/* Left Radar + Status */}
          <div className="flex flex-wrap items-center gap-4">
            <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
              <circle
                cx="16"
                cy="16"
                r="14"
                stroke={suit.primary}
                strokeOpacity="0.45"
                strokeWidth="1"
                fill="none"
              />
              <circle
                cx="16"
                cy="16"
                r="8"
                stroke={suit.accent}
                strokeOpacity="0.4"
                strokeWidth="1"
                fill="none"
              />
              <line
                x1="16"
                y1="2"
                x2="16"
                y2="30"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.7"
              />
              <line
                x1="2"
                y1="16"
                x2="30"
                y2="16"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="0.7"
              />
              <circle cx="21" cy="11" r="2" fill={suit.primary} />
              <circle cx="11" cy="20" r="1.5" fill={suit.accent} />
              <circle cx="16" cy="16" r="1.5" fill="#10b981" />
            </svg>

            <span className="flex items-center gap-2 text-white">
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: suit.primary }}
              />
              ANKY-SENSE HUD: ACTIVE [3 CLUSTERS]
            </span>
            <span className="hidden sm:inline text-white/45">
              SECTOR: CHENNAI-IND
            </span>
            <span className="hidden md:inline text-emerald-400">
              PIPELINE INTEGRITY: 100%
            </span>
          </div>

          {/* Right Pills */}
          <div className="flex items-center gap-2 text-[9.5px]">
            <span className="rounded-sm border border-white/10 bg-white/[0.03] px-2 py-0.5 text-white/70">
              PING: 14ms
            </span>
            <span className="rounded-sm border border-white/10 bg-white/[0.03] px-2 py-0.5 text-white/70">
              SFX: {sfxEnabled ? "ON" : "OFF"}
            </span>
            <span
              className="rounded-sm border px-2 py-0.5"
              style={{
                borderColor: `${suit.primary}55`,
                color: suit.primary,
              }}
            >
              V2.0 · 0 ERRORS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
