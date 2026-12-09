"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

const ROLES = [
  "ML & AGENTIC AI ENGINEER",
  "LANGGRAPH & FASTAPI ARCHITECT",
  "FULL-STACK ML SYSTEMS",
];

export function HeroSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-20 px-6 md:px-12 overflow-hidden"
    >
      {/* Radial Vignette & Bottom Fade over 3D Skyline + Web */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 18%, rgba(8,8,16,0.86) 86%), linear-gradient(to top, #080810 0%, transparent 32%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full space-y-7">
        {/* Status Pill */}
        <div
          className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-[#0c0c18]/85 backdrop-blur-md px-4 py-1.5 border font-mono-tech text-[11px]"
          style={{ borderColor: `${suit.primary}4D` }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: suit.primary }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: suit.primary }}
            />
          </span>
          <span className="font-semibold tracking-wider text-white">
            {ROLES[roleIdx]}
          </span>
          <span className="text-white/30">|</span>
          <span style={{ color: suit.accent }}>
            Available for Internships &amp; Freelance
          </span>
        </div>

        {/* Multi-Color Giant Headline */}
        <h1 className="font-bold text-[clamp(2.8rem,8.5vw,7.2rem)] leading-[0.92] tracking-tight text-white">
          Abihail{" "}
          <span className="text-spider">Nans</span>{" "}
          <span className="text-web">Kuiper.</span>
        </h1>

        {/* Bio Copy */}
        <p className="text-white/70 text-base md:text-xl max-w-2xl leading-relaxed">
          {PROFILE.tagline}
        </p>

        {/* 4-Column Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl p-4 rounded-sm bg-[#0c0c18]/65 border border-white/[0.06] backdrop-blur-sm">
          <div>
            <div className="font-bold text-2xl text-white">9.2</div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              CGPA / 10.0
            </div>
          </div>
          <div>
            <div className="font-bold text-2xl text-spider">10</div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              ML Apps Live
            </div>
          </div>
          <div>
            <div className="font-bold text-2xl text-web">150+</div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              LeetCode
            </div>
          </div>
          <div>
            <div className="font-bold text-2xl text-white">2+ Yrs</div>
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              Python · SQL
            </div>
          </div>
        </div>

        {/* CTA Row */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#work"
            className="btn-slanted inline-flex items-center gap-2 px-7 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-widest text-white transition hover:brightness-110"
            style={{
              backgroundColor: suit.primary,
              boxShadow: `0 0 26px ${suit.glow}60`,
            }}
          >
            <span>INSPECT VAULT</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#credentials"
            className="btn-slanted inline-flex items-center gap-2 border border-white/25 bg-[#0c0c18]/80 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-white transition hover:border-white/50"
          >
            <span>CREDENTIALS</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#0c0c18]/75 px-4 py-3.5 font-mono-tech text-xs text-white/75 transition hover:text-white hover:border-white/30"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? "Copied!" : "Copy Email"}</span>
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#0c0c18]/75 px-4 py-3.5 font-mono-tech text-xs text-white/75 transition hover:text-white hover:border-white/30"
          >
            LinkedIn
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#0c0c18]/75 px-4 py-3.5 font-mono-tech text-xs text-white/75 transition hover:text-white hover:border-white/30"
          >
            GitHub
          </a>
        </div>

        {/* Location Pin Line */}
        <div className="flex items-center gap-2 pt-2 font-mono-tech text-[11px] uppercase tracking-widest text-white/50">
          <MapPin
            className="h-3.5 w-3.5 animate-bounce"
            style={{ color: suit.primary }}
          />
          <span>CHENNAI, INDIA · IST / REMOTE AVAILABLE</span>
        </div>
      </div>
    </section>
  );
}
