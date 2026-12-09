"use client";

import { TIMELINE } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

export function TimelineSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  return (
    <section
      id="timeline"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      <div className="web-num left-[-2vw] top-8" aria-hidden="true">
        05
      </div>

      <div className="relative z-10 mx-auto max-w-5xl space-y-12">
        <div className="space-y-3">
          <div className="web-label">05 // CHRONOLOGY.LOG</div>
          <h2 className="font-bold text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-white">
            Field <span className="text-spider">Timeline.</span>
          </h2>
        </div>

        {/* Vertical Neon Spine */}
        <div className="relative pl-8 sm:pl-10 space-y-8">
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-2 bottom-2 w-px"
            style={{
              background: `linear-gradient(to bottom, ${suit.primary}, ${suit.accent}, transparent)`,
            }}
          />

          {TIMELINE.map((entry, idx) => (
            <div key={entry.id} className="relative">
              {/* Circular Ring Node */}
              <div
                aria-hidden="true"
                className="absolute -left-8 sm:-left-10 top-6 h-5 w-5 rounded-full bg-[#080810] border flex items-center justify-center"
                style={{ borderColor: suit.primary }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: suit.primary,
                    boxShadow: `0 0 10px ${suit.primary}`,
                  }}
                />
              </div>

              <div className="web-panel rounded-sm p-6 md:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-sm border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-widest"
                      style={{
                        borderColor: `${suit.primary}55`,
                        backgroundColor: `${suit.primary}1A`,
                        color: suit.primary,
                      }}
                    >
                      {entry.period}
                    </span>
                    {idx === 0 && (
                      <span className="rounded-sm bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-widest text-emerald-400">
                        RECENT CHAPTER
                      </span>
                    )}
                  </div>
                  <span className="font-mono-tech text-[11px] text-white/45">
                    {entry.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-xl text-white">{entry.role}</h3>
                  <p
                    className="font-mono-tech text-xs mt-0.5"
                    style={{ color: suit.accent }}
                  >
                    {entry.org}
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-white/75">
                  {entry.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span
                        className="font-mono-tech font-bold mt-0.5"
                        style={{ color: suit.primary }}
                      >
                        &gt;
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 font-mono-tech text-[10px] text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
