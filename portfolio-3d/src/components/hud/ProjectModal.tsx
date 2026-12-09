"use client";

import { ExternalLink, GitBranch, X } from "lucide-react";
import { ProjectCaseStudy } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Architecture Deep-Dive`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="web-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-sm p-6 md:p-8 space-y-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, ${suit.primary}, ${suit.accent}, transparent)`,
          }}
        />

        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="space-y-1">
            <span
              className="font-mono-tech text-[10px] uppercase tracking-widest"
              style={{ color: suit.primary }}
            >
              {project.tagBadge} · ARCHITECTURE DEEP-DIVE
            </span>
            <h3 className="font-bold text-2xl text-white">{project.title}</h3>
            <p className="font-mono-tech text-xs" style={{ color: suit.accent }}>
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm border border-white/10 bg-white/[0.04] p-1.5 text-white/60 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-white/80">
          {project.summary}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-sm border border-white/[0.08] bg-[#080810] px-3 py-2.5"
            >
              <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/45">
                {m.label}
              </div>
              <div
                className="font-mono-tech text-sm font-bold mt-0.5"
                style={{ color: suit.primary }}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-white/55">
            <GitBranch className="h-3.5 w-3.5" style={{ color: suit.primary }} />
            <span>PIPELINE STAGES</span>
          </div>
          <div className="space-y-2">
            {project.pipeline.map((step) => (
              <div
                key={step.stage}
                className="rounded-sm border border-white/[0.08] bg-[#080810]/90 p-3.5"
              >
                <div
                  className="font-mono-tech text-xs font-semibold"
                  style={{ color: suit.primary }}
                >
                  {step.stage}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stackTags.map((t) => (
              <span
                key={t}
                className="rounded-sm bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 font-mono-tech text-[10px] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-slanted inline-flex items-center gap-1.5 px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: suit.primary }}
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
