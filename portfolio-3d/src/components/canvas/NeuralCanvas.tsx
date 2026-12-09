"use client";

import { Component, ReactNode, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ClusterId } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";
import { AmbientField } from "./AmbientField";
import { CameraRig } from "./CameraRig";
import { CitySkyline3D } from "./CitySkyline3D";
import { SignalBeam3D } from "./SignalBeam3D";
import { SpiderWeb3D } from "./SpiderWeb3D";

interface NeuralCanvasProps {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  activeCluster: ClusterId | "all";
  activeSection: string;
  force2D: boolean;
  onSelectNode: (nodeId: string) => void;
  onHoverNode: (nodeId: string | null) => void;
  onCapabilityChange?: (status: {
    webglSupported: boolean;
    reducedMotion: boolean;
    isMobile: boolean;
  }) => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function NeuralCanvas({
  selectedNodeId,
  activeSection,
  force2D,
  onCapabilityChange,
}: NeuralCanvasProps) {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  const [webglSupported] = useState(() => checkWebGLSupport());
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    onCapabilityChange?.({
      webglSupported,
      reducedMotion: motionQuery.matches,
      isMobile: window.innerWidth < 1024,
    });

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      onCapabilityChange?.({
        webglSupported,
        reducedMotion: e.matches,
        isMobile: window.innerWidth < 1024,
      });
    };

    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      onCapabilityChange?.({
        webglSupported,
        reducedMotion: motionQuery.matches,
        isMobile: mobile,
      });
    };

    motionQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", handleResize);
    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [webglSupported, onCapabilityChange]);

  const shouldRender3D = webglSupported && !reducedMotion && !force2D;

  if (!shouldRender3D) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0.5, 6.2], fov: 50, near: 0.1, far: 100 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <fog attach="fog" args={[suit.bg, 8, 34]} />
          <ambientLight intensity={0.45} />
          <pointLight position={[0, 3, 2]} intensity={14} color={suit.primary} />
          <pointLight position={[-6, 4, -4]} intensity={12} color={suit.accent} />
          <pointLight position={[6, 2, -10]} intensity={14} color={suit.primary} />

          <AmbientField count={isMobile ? 220 : 540} />
          <CitySkyline3D
            primaryColor={suit.primary}
            accentColor={suit.accent}
          />
          <SpiderWeb3D
            primaryColor={suit.primary}
            accentColor={suit.accent}
          />
          <SignalBeam3D primaryColor={suit.primary} />

          <CameraRig
            selectedNodeId={selectedNodeId}
            activeSection={activeSection}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
