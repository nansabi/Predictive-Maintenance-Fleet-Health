"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ClusterId, ProjectCaseStudy } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";
import { CustomCursor } from "@/components/hud/CustomCursor";
import { FallbackBackdrop } from "@/components/hud/FallbackBackdrop";
import { ProjectModal } from "@/components/hud/ProjectModal";
import { TelemetryHUD } from "@/components/hud/TelemetryHUD";
import { TopNav } from "@/components/hud/TopNav";
import { ArsenalMarquee } from "@/components/sections/ArsenalMarquee";
import { BridgeStrip } from "@/components/sections/BridgeStrip";
import { ContactSection } from "@/components/sections/ContactSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { OriginsSection } from "@/components/sections/OriginsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TimelineSection } from "@/components/sections/TimelineSection";

const NeuralCanvas = dynamic(
  () => import("@/components/canvas/NeuralCanvas").then((m) => m.NeuralCanvas),
  { ssr: false }
);

const SECTION_IDS = [
  "hero",
  "origins",
  "arsenal",
  "work",
  "skills",
  "credentials",
  "timeline",
  "contact",
];

export default function HomePage() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  const [activeSection, setActiveSection] = useState<string>("hero");
  const [force2D, setForce2D] = useState(false);
  const [modalProject, setModalProject] = useState<ProjectCaseStudy | null>(null);
  const [activeCluster] = useState<ClusterId | "all">("all");
  const [capabilities, setCapabilities] = useState({
    webglSupported: true,
    reducedMotion: false,
    isMobile: false,
  });

  // Sync Suit CSS variables into <html>
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--skin-primary", suit.primary);
    root.style.setProperty("--skin-accent", suit.accent);
    root.style.setProperty("--skin-glow", suit.glow);
  }, [suit]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          }
        },
        { rootMargin: "-30% 0px -45% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleCapabilityChange = useCallback(
    (status: {
      webglSupported: boolean;
      reducedMotion: boolean;
      isMobile: boolean;
    }) => {
      setCapabilities(status);
    },
    []
  );

  const is3DActive =
    capabilities.webglSupported && !capabilities.reducedMotion && !force2D;

  return (
    <div className="relative min-h-screen bg-[#080810] text-[#e8e8ec]">
      {/* Verlet Web Cursor + Reticle */}
      <CustomCursor />

      {/* Fixed 3D Skyline + Radial Web + Signal Beam (or 2D Fallback) */}
      {is3DActive ? (
        <NeuralCanvas
          selectedNodeId={modalProject?.nodeId ?? null}
          hoveredNodeId={null}
          activeCluster={activeCluster}
          activeSection={activeSection}
          force2D={force2D}
          onSelectNode={() => {}}
          onHoverNode={() => {}}
          onCapabilityChange={handleCapabilityChange}
        />
      ) : (
        <FallbackBackdrop />
      )}

      {/* Subtle Cyber Grid & CRT Scanlines */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none cyber-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-30 pointer-events-none scanlines opacity-30"
      />

      {/* Top Navigation & Suit Switcher */}
      <TopNav
        activeSection={activeSection}
        force2D={force2D}
        is3DActive={is3DActive}
        onToggle2D={() => setForce2D((prev) => !prev)}
      />

      {/* Floating Spider-Sense Telemetry HUD & Hotkeys Modal */}
      <TelemetryHUD activeSection={activeSection} />

      {/* Architecture Deep-Dive Modal */}
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />

      {/* Page Sections */}
      <main className="relative z-10">
        <HeroSection />
        <BridgeStrip />
        <OriginsSection />
        <ArsenalMarquee />
        <ProjectsSection onOpenProject={setModalProject} />
        <SkillsSection />
        <CredentialsSection />
        <TimelineSection />
        <ContactSection />
      </main>
    </div>
  );
}
