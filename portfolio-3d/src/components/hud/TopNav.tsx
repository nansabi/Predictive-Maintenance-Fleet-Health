"use client";

import { Boxes, Eye, Volume2, VolumeX } from "lucide-react";
import { SUITS, SUIT_ORDER, useThemeStore } from "@/store/useThemeStore";

interface TopNavProps {
  activeSection: string;
  force2D: boolean;
  is3DActive: boolean;
  onToggle2D: () => void;
}

const NAV_ITEMS = [
  { id: "origins", label: "ORIGINS" },
  { id: "arsenal", label: "ARSENAL" },
  { id: "work", label: "WORK" },
  { id: "skills", label: "SKILLS" },
  { id: "credentials", label: "CREDENTIALS" },
  { id: "timeline", label: "TIMELINE" },
  { id: "contact", label: "CONTACT" },
];

export function TopNav({
  activeSection,
  force2D,
  is3DActive,
  onToggle2D,
}: TopNavProps) {
  const suitId = useThemeStore((s) => s.suitId);
  const sfxEnabled = useThemeStore((s) => s.sfxEnabled);
  const setSuit = useThemeStore((s) => s.setSuit);
  const toggleSfx = useThemeStore((s) => s.toggleSfx);
  const suit = SUITS[suitId];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 px-4 sm:px-6 md:px-10 flex items-center justify-between gap-3 bg-[#080810]/90 backdrop-blur-xl border-b"
      style={{ borderColor: `${suit.primary}28` }}
    >
      {/* Left Brand */}
      <a href="#hero" className="flex items-center gap-2.5 shrink-0">
        <span
          className="h-3.5 w-2 rounded-full"
          style={{
            backgroundColor: suit.primary,
            boxShadow: `0 0 12px ${suit.primary}`,
          }}
        />
        <span className="font-bold text-lg tracking-tight text-white">AN.</span>
        <span className="hidden sm:inline font-mono-tech text-[10px] uppercase tracking-widest text-white/40">
          {"// ANKY OS"}
        </span>
      </a>

      {/* Center Mono Links */}
      <nav
        aria-label="Primary sections"
        className="hidden xl:flex items-center gap-3.5 shrink-0"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative py-1 whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-wider transition-colors"
              style={{ color: active ? "#ffffff" : "rgba(255,255,255,0.58)" }}
            >
              {item.label}
              <span
                className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-opacity"
                style={{
                  backgroundColor: suit.primary,
                  opacity: active ? 1 : 0,
                }}
              />
            </a>
          );
        })}
      </nav>

      {/* Right Controls: SFX + 4-Suit Switcher + 3D/2D + Slanted SIGNAL CTA */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={toggleSfx}
          className="hidden sm:inline-flex items-center gap-1 whitespace-nowrap rounded-sm border border-white/10 bg-[#0c0c18]/90 px-2 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/70 transition hover:text-white"
          title="Toggle click sound effects [M]"
        >
          {sfxEnabled ? (
            <Volume2 className="h-3 w-3 shrink-0" style={{ color: suit.primary }} />
          ) : (
            <VolumeX className="h-3 w-3 shrink-0 text-white/45" />
          )}
          <span>SFX {sfxEnabled ? "ON" : "OFF"}</span>
        </button>

        {/* 4-Suit Theme Pill */}
        <div className="hidden md:flex items-center gap-0.5 rounded-sm border border-white/10 bg-[#0c0c18]/90 px-1.5 py-1">
          <span className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/40 px-1">
            SUIT:
          </span>
          {SUIT_ORDER.map((id) => {
            const s = SUITS[id];
            const active = suitId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSuit(id)}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-sm px-1.5 py-1 font-mono-tech text-[9.5px] transition ${
                  active
                    ? "bg-white/10 text-white border border-white/15"
                    : "text-white/55 hover:text-white border border-transparent"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: s.dotColor }}
                />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D / 2D Fallback Toggle */}
        <button
          type="button"
          onClick={onToggle2D}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-sm border border-white/10 bg-[#0c0c18]/90 px-2 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-white/75 transition hover:text-white"
          aria-pressed={force2D}
          title="Toggle 3D WebGL / 2D fallback"
        >
          {is3DActive ? (
            <Boxes className="h-3 w-3 shrink-0" style={{ color: suit.accent }} />
          ) : (
            <Eye className="h-3 w-3 shrink-0" style={{ color: suit.primary }} />
          )}
          <span>{is3DActive ? "3D" : "2D"}</span>
        </button>

        {/* Slanted Primary CTA */}
        <a
          href="#contact"
          className="btn-slanted whitespace-nowrap px-4 py-2 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-white transition hover:brightness-110"
          style={{
            backgroundColor: suit.primary,
            boxShadow: `0 0 20px ${suit.glow}55`,
          }}
        >
          SIGNAL
        </a>
      </div>
    </header>
  );
}
