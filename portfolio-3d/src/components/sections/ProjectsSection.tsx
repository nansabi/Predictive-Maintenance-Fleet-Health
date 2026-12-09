"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { PROJECTS, ProjectCaseStudy } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

const CATEGORIES: Array<"ALL" | ProjectCaseStudy["category"]> = [
  "ALL",
  "Agentic AI",
  "ML & MLOps",
  "NLP & Vision",
  "Production & Tabular",
];

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];
  const [filter, setFilter] = useState<"ALL" | ProjectCaseStudy["category"]>("ALL");

  const visible =
    filter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      <div className="web-num right-[-2vw] top-8" aria-hidden="true">
        02
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-10">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="web-label">02 // THE MULTIVERSE VAULT</div>
            <h2 className="font-bold text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-white">
              Selected <span className="text-spider">Work.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="rounded-sm border px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-widest transition"
                  style={
                    active
                      ? {
                          backgroundColor: suit.primary,
                          borderColor: suit.primary,
                          color: "#ffffff",
                          boxShadow: `0 0 16px ${suit.glow}80`,
                        }
                      : {
                          backgroundColor: "rgba(12,12,24,0.8)",
                          borderColor: "rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.6)",
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Vault Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visible.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const leadMetric = project.metrics[0];
            return (
              <article
                key={project.id}
                className="web-panel card-shimmer rounded-sm p-6 md:p-8 flex flex-col justify-between gap-6 relative"
              >
                {/* Top 2px Gradient Accent Bar */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: `linear-gradient(90deg, ${suit.primary}, ${suit.accent}, transparent)`,
                  }}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[11px] font-semibold tracking-widest"
                      style={{ color: suit.primary }}
                    >
                      {num} {"//"} 2026
                    </span>
                    <span className="rounded-sm border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-widest text-white/75">
                      {project.category}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-xl md:text-2xl text-white">
                      {project.title}
                    </h3>
                    <p
                      className="font-mono-tech text-xs"
                      style={{ color: suit.accent }}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-white/70">
                    {project.summary}
                  </p>

                  {/* Stat Badge + Architecture Deep-Dive Button */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {leadMetric && (
                      <span className="rounded-sm border border-white/10 bg-[#080810] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white/80">
                        {leadMetric.label}:{" "}
                        <strong style={{ color: suit.primary }}>
                          {leadMetric.value}
                        </strong>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-sm border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition hover:brightness-125"
                      style={{
                        borderColor: `${suit.accent}66`,
                        backgroundColor: `${suit.accent}1A`,
                        color: "#e8e8ec",
                      }}
                    >
                      <Layers className="h-3 w-3" style={{ color: suit.accent }} />
                      <span>Architecture Deep-Dive</span>
                    </button>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 font-mono-tech text-[10px] text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Links */}
                <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <div className="flex items-center gap-4">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white/70 transition hover:text-white"
                    >
                      <span>Code</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="font-mono-tech text-xs transition hover:text-white"
                      style={{ color: suit.primary }}
                    >
                      Pipeline →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Open ${project.title} details`}
                    className="text-white/45 transition hover:translate-x-1 hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
