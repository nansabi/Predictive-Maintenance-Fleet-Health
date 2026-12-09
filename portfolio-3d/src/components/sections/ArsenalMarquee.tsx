"use client";

import {
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";

const ROW1 = [
  { name: "LangChain", sub: "AGENTS", color: "#CC0000", icon: Workflow },
  { name: "LangGraph", sub: "AGENT FLOWS", color: "#0047FF", icon: GitBranch },
  { name: "CrewAI", sub: "MULTI-AGENT", color: "#CC0000", icon: Cpu },
  { name: "AutoGen", sub: "ORCHESTRATION", color: "#9900FF", icon: Layers },
  { name: "MCP", sub: "TOOL PROTOCOL", color: "#0047FF", icon: Terminal },
  { name: "RAGAS · DeepEval", sub: "LLM EVALS", color: "#EAB308", icon: ShieldCheck },
  { name: "Flowise · Langflow", sub: "VISUAL FLOWS", color: "#10B981", icon: Workflow },
  { name: "OpenCode · Claude Code", sub: "AI DEV TOOLS", color: "#CC0000", icon: Code2 },
  { name: "OpenClaw · Hermes", sub: "AI AGENTS", color: "#38BDF8", icon: Zap },
];

const ROW2 = [
  { name: "PyTorch", sub: "DEEP LEARNING", color: "#CC0000", icon: Brain },
  { name: "XGBoost · Sklearn", sub: "TABULAR ML", color: "#0047FF", icon: Database },
  { name: "TensorFlow · OpenCV", sub: "VISION", color: "#EAB308", icon: Layers },
  { name: "FastAPI · Flask", sub: "BACKEND APIS", color: "#10B981", icon: Server },
  { name: "MLflow · Docker", sub: "MLOPS", color: "#0047FF", icon: Box },
  { name: "Kubernetes · Airflow", sub: "DEPLOYMENT", color: "#9900FF", icon: Workflow },
  { name: "PySpark · Pandas", sub: "DATA ENG", color: "#CC0000", icon: Database },
  { name: "Python · SQL · JS", sub: "PROGRAMMING", color: "#38BDF8", icon: Code2 },
  { name: "Meshy AI · Loopa", sub: "3D & VIDEO AI", color: "#FB7185", icon: Box },
];

function MarqueeChip({
  name,
  sub,
  color,
  Icon,
}: {
  name: string;
  sub: string;
  color: string;
  Icon: typeof Cpu;
}) {
  return (
    <div className="flex items-center gap-3 rounded-sm bg-[#0c0c18] border border-white/[0.07] px-4 py-2.5 shrink-0">
      <div
        className="h-7 w-7 rounded-sm flex items-center justify-center shrink-0"
        style={{
          backgroundColor: `${color}22`,
          border: `1px solid ${color}55`,
          color,
        }}
      >
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div>
        <div className="text-xs font-semibold text-white whitespace-nowrap">
          {name}
        </div>
        <div className="font-mono-tech text-[9.5px] uppercase tracking-wider text-white/45 whitespace-nowrap">
          {sub}
        </div>
      </div>
    </div>
  );
}

export function ArsenalMarquee() {
  return (
    <section
      id="arsenal"
      aria-label="Technology Arsenal"
      className="relative py-12 bg-[#080810]/70 border-y border-white/[0.05] overflow-hidden marquee-wrap"
    >
      {/* Left & Right Gradient Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-44 z-10 bg-gradient-to-r from-[#080810] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-44 z-10 bg-gradient-to-l from-[#080810] to-transparent"
      />

      <div className="mx-auto max-w-6xl px-6 md:px-12 mb-5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
        <span>ACTIVE STACK // TOOLS &amp; FRAMEWORKS</span>
        <span className="hidden sm:inline">CONTINUOUS DEPLOYMENT</span>
      </div>

      <div className="space-y-3">
        {/* Row 1 -> Left */}
        <div className="flex overflow-hidden">
          <div className="flex gap-3 animate-marquee-left">
            {[...ROW1, ...ROW1].map((item, idx) => (
              <MarqueeChip
                key={`r1-${idx}`}
                name={item.name}
                sub={item.sub}
                color={item.color}
                Icon={item.icon}
              />
            ))}
          </div>
        </div>

        {/* Row 2 -> Right */}
        <div className="flex overflow-hidden">
          <div className="flex gap-3 animate-marquee-right">
            {[...ROW2, ...ROW2].map((item, idx) => (
              <MarqueeChip
                key={`r2-${idx}`}
                name={item.name}
                sub={item.sub}
                color={item.color}
                Icon={item.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
