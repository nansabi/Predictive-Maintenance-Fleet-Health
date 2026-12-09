"use client";

import { useEffect, useState } from "react";
import { Keyboard, X } from "lucide-react";
import { SUITS, SUIT_ORDER, useThemeStore } from "@/store/useThemeStore";

interface TelemetryHUDProps {
  activeSection: string;
}

export function TelemetryHUD({ activeSection }: TelemetryHUDProps) {
  const suitId = useThemeStore((s) => s.suitId);
  const setSuit = useThemeStore((s) => s.setSuit);
  const toggleSfx = useThemeStore((s) => s.toggleSfx);
  const hotkeysOpen = useThemeStore((s) => s.hotkeysOpen);
  const setHotkeysOpen = useThemeStore((s) => s.setHotkeysOpen);
  const suit = SUITS[suitId];

  const [collapsed, setCollapsed] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const handleScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.round((window.scrollY / max) * 100));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const tick = () => {
      frames++;
      const now = performance.now();
      if (now - last >= 1000) {
        setFps(frames);
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Global Hotkeys [1-4], [M], [?]
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "1") setSuit(SUIT_ORDER[0]);
      else if (e.key === "2") setSuit(SUIT_ORDER[1]);
      else if (e.key === "3") setSuit(SUIT_ORDER[2]);
      else if (e.key === "4") setSuit(SUIT_ORDER[3]);
      else if (e.key.toLowerCase() === "m") toggleSfx();
      else if (e.key === "?") setHotkeysOpen(!hotkeysOpen);
      else if (e.key === "Escape" && hotkeysOpen) setHotkeysOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSuit, toggleSfx, hotkeysOpen, setHotkeysOpen]);

  return (
    <>
      {/* Top-Right Spider-Sense Telemetry HUD */}
      <aside
        aria-label="System Telemetry HUD"
        className="fixed top-20 right-4 z-40 hidden sm:block w-44 rounded-sm bg-[#080810]/90 backdrop-blur-md border border-white/[0.08] p-3 font-mono-tech text-[9px] uppercase tracking-widest animate-hud-flicker"
      >
        {/* 4 Corner Brackets */}
        <span
          className="absolute top-0 left-0 h-2 w-2 border-t border-l"
          style={{ borderColor: suit.primary }}
        />
        <span
          className="absolute top-0 right-0 h-2 w-2 border-t border-r"
          style={{ borderColor: suit.primary }}
        />
        <span
          className="absolute bottom-0 left-0 h-2 w-2 border-b border-l"
          style={{ borderColor: suit.primary }}
        />
        <span
          className="absolute bottom-0 right-0 h-2 w-2 border-b border-r"
          style={{ borderColor: suit.primary }}
        />

        <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-2">
          <span className="flex items-center gap-1.5" style={{ color: suit.primary }}>
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: suit.primary }}
            />
            ANKY-SENSE
          </span>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="text-white/50 hover:text-white"
            aria-label={collapsed ? "Expand telemetry" : "Collapse telemetry"}
          >
            {collapsed ? "[+]" : "[—]"}
          </button>
        </div>

        {!collapsed && (
          <div className="space-y-1.5 text-right">
            <div className="flex justify-between">
              <span className="text-white/45">SECTOR:</span>
              <span style={{ color: suit.primary }}>
                {activeSection.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/45">PROGRESS:</span>
              <span className="text-white">{scrollPct}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/45">FPS:</span>
              <span className="text-emerald-400">{fps}</span>
            </div>

            <div className="pt-1 border-t border-white/[0.06] space-y-0.5 text-[8.5px]">
              <div className="flex justify-between">
                <span className="text-white/40">LAT:</span>
                <span style={{ color: suit.accent }}>13.0827° N</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">LNG:</span>
                <span style={{ color: suit.accent }}>80.2707° E</span>
              </div>
            </div>

            <div className="pt-1 border-t border-white/[0.06] space-y-1">
              <div className="flex justify-between">
                <span className="text-white/40">SUIT:</span>
                <span className="text-white">{suit.name.toUpperCase()}</span>
              </div>
              <div className="flex justify-between text-[8px]">
                <span className="text-white/40">NANITE MESH</span>
                <span className="text-white/75">{Math.max(24, scrollPct)}%</span>
              </div>
              <div className="h-1 w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${Math.max(24, scrollPct)}%`,
                    backgroundColor: suit.primary,
                  }}
                />
              </div>
            </div>

            <div className="pt-1 flex items-center justify-end gap-1.5 text-emerald-400 text-[8.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>SYS_NOMINAL</span>
            </div>
          </div>
        )}
      </aside>

      {/* Bottom-Left Hotkeys Trigger */}
      <button
        type="button"
        onClick={() => setHotkeysOpen(true)}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-1.5 rounded-sm bg-[#080812]/85 backdrop-blur-md border border-white/10 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-white/70 transition hover:text-white hover:border-white/25"
      >
        <Keyboard className="h-3 w-3" style={{ color: suit.primary }} />
        <span>HOTKEYS ?</span>
      </button>

      {/* Hotkeys Modal */}
      {hotkeysOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard Shortcuts"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setHotkeysOpen(false)}
        >
          <div
            className="web-panel w-full max-w-sm rounded-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-white">
                SYSTEM HOTKEYS
              </span>
              <button
                type="button"
                onClick={() => setHotkeysOpen(false)}
                className="text-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2.5 font-mono-tech text-xs">
              {[
                ["1 – 4", "Switch Suit Theme (Classic / Miles / Venom / Iron)"],
                ["M", "Toggle Tactical Click SFX"],
                ["?", "Open / Close Hotkeys Overlay"],
                ["ESC", "Close Modal"],
              ].map(([key, desc]) => (
                <div key={key} className="flex items-center justify-between gap-4">
                  <span className="text-white/65">{desc}</span>
                  <kbd
                    className="rounded-sm border border-white/15 bg-white/5 px-2 py-0.5 text-[11px]"
                    style={{ color: suit.primary }}
                  >
                    {key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
