"use client";

import { SKILL_GROUPS, TOOL_PILLS } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

const BAR_COLORS = [
  "#00D8FF",
  "#3B82F6",
  "#EC4899",
  "#F43F5E",
  "#CC0000",
  "#9900FF",
  "#84CC16",
  "#10B981",
  "#EAB308",
];

export function SkillsSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  return (
    <section
      id="skills"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      <div className="web-num left-[-2vw] top-8" aria-hidden="true">
        03
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-12">
        <div className="space-y-3">
          <div className="web-label">03 // TECHNICAL PROFICIENCY</div>
          <h2 className="font-bold text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-white">
            Skill <span className="text-spider">Matrix.</span>
          </h2>
        </div>

        {/* 2-Column Clustered Progress Bars matching portfolio-jodan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
          {SKILL_GROUPS.map((group, gi) => (
            <div key={group.cat} className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                <h3 className="font-bold text-base tracking-tight text-white">
                  {group.cat}
                </h3>
                <span
                  className="font-mono-tech text-[10px] uppercase tracking-widest"
                  style={{ color: suit.primary }}
                >
                  CLUSTER_0{gi + 1}
                </span>
              </div>

              <div className="space-y-3.5">
                {group.items.map((item, ii) => {
                  const color = BAR_COLORS[(gi * 3 + ii) % BAR_COLORS.length];
                  return (
                    <div key={item.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-white/85">
                          {item.name}
                        </span>
                        <span
                          className="font-mono-tech font-semibold"
                          style={{ color }}
                        >
                          {item.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full transition-all duration-700"
                          style={{
                            width: `${item.level}%`,
                            backgroundColor: color,
                            boxShadow: `0 0 10px ${color}`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem Pills */}
        <div className="web-panel rounded-sm p-5 space-y-3">
          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
            ECOSYSTEM // AGENTS, TOOLS &amp; INFRASTRUCTURE
          </div>
          <div className="flex flex-wrap gap-2">
            {TOOL_PILLS.map((pill) => (
              <span
                key={pill}
                className="rounded-sm bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 font-mono-tech text-[11px] text-white/75"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
