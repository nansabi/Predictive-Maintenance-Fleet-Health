"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Cpu } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

interface TermLine {
  text: string;
  tone?: "accent" | "muted" | "normal";
}

const INITIAL_LINES: TermLine[] = [
  {
    text: "Abihail Nans Kuiper — AI/ML Engineer · Chennai, India",
    tone: "accent",
  },
  {
    text: "Type help to list commands. Try projects, skills, or experience.",
    tone: "normal",
  },
];

export function OriginsSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  const [clock, setClock] = useState("10:30:00");
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [cmdInput, setCmdInput] = useState("");
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour12: false,
          })
        );
      } catch {
        setClock("IST +05:30");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // Deterministic 52-cell commit heatmap
  const heatmapCells = useMemo(() => {
    return Array.from({ length: 56 }, (_, i) => {
      const weight = ((i * 37 + 13) % 10) / 10;
      return weight;
    });
  }, []);

  function runCmd(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const next: TermLine[] = [
      ...lines,
      { text: `abihail@devfolio:~$ ${cmd}`, tone: "muted" },
    ];

    switch (cmd) {
      case "help":
        next.push({
          text: "Commands: about · skills · projects · experience · credentials · contact · clear",
        });
        break;
      case "about":
        next.push({
          text: "B.Tech IT @ Kings Engineering College (CGPA 9.2/10) · 10 ML Apps Deployed · IBM Regional Finalist.",
          tone: "accent",
        });
        break;
      case "skills":
        next.push({
          text: "Python · XGBoost · PyTorch · LangGraph · CrewAI · MCP · FastAPI · MLflow · Docker · K8s",
          tone: "accent",
        });
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "projects":
        next.push({
          text: "Sentinel v2 · C-MAPSS RUL · Nintex Converter · SAFETEXT · EMI Predict · Brain MRI · Voyage ML",
          tone: "accent",
        });
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "experience":
        next.push({
          text: "AI/ML Intern @ Labmentix (May–Nov 2026) · Generative AI Intern @ Prodigy InfoTech (Mar 2026).",
        });
        document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "credentials":
        next.push({
          text: "IBM SkillsBuild Finalist · Microsoft AI · AWS Cloud · MongoDB RAG · Deloitte Forage.",
        });
        document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "contact":
        next.push({
          text: `${PROFILE.email} · ${PROFILE.phone} · ${PROFILE.location}`,
          tone: "accent",
        });
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "clear":
        setLines([]);
        return;
      default:
        next.push({ text: `command not found: ${cmd} — type help` });
    }

    setLines(next.slice(-10));
    setTimeout(() => {
      if (outRef.current) {
        outRef.current.scrollTop = outRef.current.scrollHeight;
      }
    }, 20);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    runCmd(cmdInput);
    setCmdInput("");
  }

  return (
    <section
      id="origins"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      {/* Giant Section Watermark */}
      <div className="web-num left-[-2vw] top-8" aria-hidden="true">
        01
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-10">
        <div className="space-y-3">
          <div className="web-label">01 // WHO_AM_I.MD</div>
          <h2 className="font-bold text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-white">
            Origins &amp; <span className="text-spider">Matrix.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Card 1: Engineering Ethos */}
          <div className="web-panel card-shimmer rounded-sm p-6 md:col-span-2 flex flex-col justify-between gap-6 relative">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: suit.primary }}
            />
            <div className="space-y-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                ENGINEERING ETHOS // ID://ANKY_001
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white/85">
                {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[1]}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4">
              <div>
                <div className="font-bold text-xl text-white">9.2</div>
                <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/45">
                  B.Tech CGPA
                </div>
              </div>
              <div>
                <div className="font-bold text-xl text-spider">10</div>
                <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/45">
                  ML Apps
                </div>
              </div>
              <div>
                <div className="font-bold text-xl text-web">150+</div>
                <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/45">
                  LeetCode
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Live Chennai Clock */}
          <div className="web-panel rounded-sm p-6 flex flex-col justify-between gap-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              LOCAL TIME // IST
            </div>
            <div>
              <div className="font-mono-tech text-3xl font-bold text-white">
                {clock}
              </div>
              <div className="font-mono-tech text-[11px] text-white/50 mt-1">
                {PROFILE.location} · UTC +5:30
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABILITY: ONLINE</span>
            </div>
          </div>

          {/* Card 3: 3D & Agentic AI Core Card */}
          <div className="web-panel rounded-sm p-6 flex flex-col items-center justify-between text-center gap-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45 w-full text-left">
              AGENTIC &amp; 3D
            </div>
            <div className="relative flex items-center justify-center h-24 w-24">
              <div
                className="absolute inset-0 rounded-full border border-dashed animate-spin"
                style={{
                  borderColor: `${suit.primary}80`,
                  animationDuration: "18s",
                }}
              />
              <div
                className="h-14 w-14 rounded-full border flex items-center justify-center bg-[#080810]"
                style={{ borderColor: `${suit.accent}88` }}
              >
                <Cpu className="h-6 w-6" style={{ color: suit.primary }} />
              </div>
            </div>
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/65">
              LangGraph · CrewAI · R3F
            </div>
          </div>

          {/* Card 4: Commit Heatmap */}
          <div className="web-panel rounded-sm p-6 md:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
                WEB SLING VELOCITY // ACTIVE COMMITS
              </span>
              <span className="font-mono-tech text-[10px] text-spider">
                7 FLAGSHIP BUILDS
              </span>
            </div>
            <div className="grid grid-cols-14 gap-1.5">
              {heatmapCells.map((val, idx) => (
                <span
                  key={idx}
                  className="aspect-square rounded-[2px]"
                  style={{
                    backgroundColor:
                      val > 0.72
                        ? suit.primary
                        : val > 0.45
                          ? `${suit.primary}66`
                          : val > 0.22
                            ? `${suit.accent}44`
                            : "rgba(255,255,255,0.05)",
                  }}
                />
              ))}
            </div>
            <p className="font-mono-tech text-[11px] text-white/55">
              Continuous shipping across Python ML pipelines, FastAPI, Docker, and multi-agent tools.
            </p>
          </div>

          {/* Card 5: Stack Resilience */}
          <div className="web-panel rounded-sm p-6 md:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
                STACK RESILIENCE
              </span>
              <span className="font-mono-tech text-[10px] text-web">
                PRODUCTION TIER
              </span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono-tech text-xs">
                  <span className="text-white">Python · FastAPI · XGBoost</span>
                  <span style={{ color: suit.primary }}>92%</span>
                </div>
                <div className="h-2 w-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: "92%",
                      background: `linear-gradient(90deg, ${suit.primary}, #ff5f57)`,
                      boxShadow: `0 0 12px ${suit.primary}`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono-tech text-xs">
                  <span className="text-white">LangGraph · CrewAI · MLflow</span>
                  <span style={{ color: suit.accent }}>88%</span>
                </div>
                <div className="h-2 w-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: "88%",
                      background: `linear-gradient(90deg, ${suit.accent}, #38bdf8)`,
                      boxShadow: `0 0 12px ${suit.accent}`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 font-mono-tech text-[10px] text-white/55">
              <span>STATUS: OPEN TO WORK</span>
              <span className="rounded-sm bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 text-emerald-400">
                ACTIVE
              </span>
            </div>
          </div>

          {/* Interactive Terminal Window */}
          <div className="web-panel rounded-sm md:col-span-3 lg:col-span-4 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#080810] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f5ba4a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="font-mono-tech text-[11px] text-white/55">
                abihail@devfolio — bash — 80x24
              </span>
              <span
                className="font-mono-tech text-[10px] uppercase tracking-wider"
                style={{ color: suit.primary }}
              >
                INTERACTIVE CONSOLE
              </span>
            </div>

            <div
              ref={outRef}
              className="h-40 overflow-y-auto px-4 py-3 space-y-1.5 font-mono-tech text-xs"
            >
              {lines.map((line, idx) => (
                <div
                  key={idx}
                  style={{
                    color:
                      line.tone === "accent"
                        ? suit.accent
                        : line.tone === "muted"
                          ? "rgba(255,255,255,0.45)"
                          : "rgba(255,255,255,0.82)",
                  }}
                >
                  {line.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-white/[0.06] bg-[#06060c] px-4 py-2.5 flex items-center gap-2 font-mono-tech text-xs"
            >
              <span style={{ color: suit.primary }}>abihail@devfolio:~$</span>
              <input
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder="type help, projects, skills, or contact..."
                aria-label="Interactive resume console"
                className="flex-1 bg-transparent text-white placeholder:text-white/25 focus:outline-none"
              />
            </form>

            <div className="border-t border-white/[0.06] px-4 py-2 flex flex-wrap gap-1.5">
              {[
                "help",
                "about",
                "projects",
                "skills",
                "experience",
                "credentials",
                "contact",
              ].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCmd(cmd)}
                  className="rounded-sm border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] text-white/70 transition hover:text-white hover:border-white/30"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
