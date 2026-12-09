"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

interface SpiderWeb3DProps {
  primaryColor: string;
  accentColor: string;
  scrollVisibleOpacity?: number;
}

export function SpiderWeb3D({
  primaryColor,
  accentColor,
}: SpiderWeb3DProps) {
  const webRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Group>(null);
  const orbsRef = useRef<THREE.Group>(null);

  const { spokes, rings, bokehOrbs, wavePoints } = useMemo(() => {
    const numSpokes = 16;
    const numRings = 7;
    const maxR = 6.2;

    const spokeLines: {
      points: [number, number, number][];
      isPrimary: boolean;
    }[] = [];

    for (let s = 0; s < numSpokes; s++) {
      const angle = (s / numSpokes) * Math.PI * 2;
      const pts: [number, number, number][] = [[0, 0, 0]];
      for (let r = 1; r <= numRings; r++) {
        const radius = (r / numRings) * maxR;
        const zCurve = -Math.pow(radius / maxR, 1.8) * 1.45;
        pts.push([Math.cos(angle) * radius, Math.sin(angle) * radius, zCurve]);
      }
      spokeLines.push({ points: pts, isPrimary: s % 2 === 0 });
    }

    const ringLines: {
      points: [number, number, number][];
      isPrimary: boolean;
    }[] = [];

    for (let r = 1; r <= numRings; r++) {
      const radius = (r / numRings) * maxR;
      const zCurve = -Math.pow(radius / maxR, 1.8) * 1.45;
      const pts: [number, number, number][] = [];
      for (let s = 0; s <= numSpokes; s++) {
        const angle = (s / numSpokes) * Math.PI * 2;
        const sag = 0.94;
        const midAngle = angle - Math.PI / numSpokes;
        if (s > 0) {
          pts.push([
            Math.cos(midAngle) * radius * sag,
            Math.sin(midAngle) * radius * sag,
            zCurve - 0.08,
          ]);
        }
        pts.push([Math.cos(angle) * radius, Math.sin(angle) * radius, zCurve]);
      }
      ringLines.push({ points: pts, isPrimary: r % 2 === 1 });
    }

    const orbs = Array.from({ length: 24 }, (_, idx) => {
      const angle = idx * 1.37;
      const dist = 1.4 + (idx % 6) * 0.9;
      return {
        pos: [
          Math.cos(angle) * dist,
          Math.sin(angle * 0.8) * 2.6 - 0.5,
          -2.5 - (idx % 5) * 2.8,
        ] as [number, number, number],
        size: 0.05 + (idx % 3) * 0.035,
        kind: idx % 3,
      };
    });

    const wPts: [number, number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const x = (t - 0.5) * 10;
      const y = Math.sin(t * Math.PI * 3) * 0.75 - 1.2;
      const z = -8.5 + Math.cos(t * Math.PI * 2) * 1.2;
      wPts.push([x, y, z]);
    }

    return {
      spokes: spokeLines,
      rings: ringLines,
      bokehOrbs: orbs,
      wavePoints: wPts,
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (webRef.current) {
      webRef.current.rotation.z += delta * 0.028;
      webRef.current.rotation.x = Math.sin(t * 0.25) * 0.06;
    }
    if (ribbonRef.current) {
      ribbonRef.current.position.y = Math.sin(t * 0.9) * 0.22;
    }
    if (orbsRef.current) {
      orbsRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group>
      {/* Hero Radial 3D Web Mesh */}
      <group ref={webRef} position={[0, 0.35, -3.4]}>
        {spokes.map((s, idx) => (
          <Line
            key={`spoke-${idx}`}
            points={s.points}
            color={s.isPrimary ? primaryColor : accentColor}
            lineWidth={1.1}
            transparent
            opacity={0.42}
          />
        ))}
        {rings.map((r, idx) => (
          <Line
            key={`ring-${idx}`}
            points={r.points}
            color={r.isPrimary ? primaryColor : accentColor}
            lineWidth={1.15}
            transparent
            opacity={0.48}
          />
        ))}
        {/* Bright Web Center Node */}
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshBasicMaterial color={primaryColor} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.55, 16, 16]} />
          <meshBasicMaterial
            color={primaryColor}
            transparent
            opacity={0.18}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Mid-Scroll Glowing Sine-Wave Energy Ribbon */}
      <group ref={ribbonRef}>
        <Line
          points={wavePoints}
          color={primaryColor}
          lineWidth={2.2}
          transparent
          opacity={0.52}
        />
      </group>

      {/* Drifting Bokeh Orbs */}
      <group ref={orbsRef}>
        {bokehOrbs.map((orb, idx) => (
          <mesh key={idx} position={orb.pos}>
            <sphereGeometry args={[orb.size, 12, 12]} />
            <meshBasicMaterial
              color={
                orb.kind === 0
                  ? primaryColor
                  : orb.kind === 1
                    ? accentColor
                    : "#eab308"
              }
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
