"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CitySkyline3DProps {
  primaryColor: string;
  accentColor: string;
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createWindowTexture(
  baseHex: string,
  litColors: string[],
  seed: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 256);

    const rand = mulberry32(seed);
    const cols = 8;
    const rows = 20;
    const cellW = 128 / cols;
    const cellH = 256 / rows;

    for (let r = 1; r < rows - 1; r++) {
      for (let c = 1; c < cols - 1; c++) {
        const roll = rand();
        if (roll < 0.24) {
          ctx.fillStyle = litColors[Math.floor(rand() * litColors.length)];
          ctx.fillRect(c * cellW + 3, r * cellH + 3, cellW - 6, cellH - 6);
        } else if (roll < 0.42) {
          ctx.fillStyle = "rgba(0,0,0,0.45)";
          ctx.fillRect(c * cellW + 3, r * cellH + 3, cellW - 6, cellH - 6);
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

interface BuildingSpec {
  pos: [number, number, number];
  size: [number, number, number];
  variant: 0 | 1 | 2;
  hasBeacon: boolean;
}

export function CitySkyline3D({
  primaryColor,
  accentColor,
}: CitySkyline3DProps) {
  const beaconsRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    return [
      createWindowTexture("#2d2712", ["#eab308", "#facc15", "#713f12"], 101),
      createWindowTexture("#2a0b12", ["#ef4444", "#cc0000", "#f59e0b"], 202),
      createWindowTexture("#0d1736", ["#3b82f6", "#60a5fa", "#1d4ed8"], 303),
    ];
  }, []);

  const buildings = useMemo<BuildingSpec[]>(() => {
    const rand = mulberry32(88421);
    const list: BuildingSpec[] = [];

    // Left & Right Manhattan-style avenue blocks leaving a central street gap
    for (let i = 0; i < 44; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const lane = Math.floor(i / 2);
      const z = 4 - lane * 2.1 - rand() * 0.8;
      const xOffset = 2.6 + (lane % 3) * 2.1 + rand() * 1.4;
      const x = side * xOffset;
      const w = 1.3 + rand() * 1.6;
      const d = 1.4 + rand() * 1.6;
      const h = 4.2 + rand() * 8.5;
      const variant = (i % 3) as 0 | 1 | 2;

      list.push({
        pos: [x, h / 2 - 4.8, z],
        size: [w, h, d],
        variant,
        hasBeacon: h > 9.4,
      });
    }

    // Distant horizon silhouette towers
    for (let i = 0; i < 14; i++) {
      const x = (i - 6.5) * 2.2 + (rand() - 0.5) * 0.8;
      if (Math.abs(x) < 1.8) continue; // Keep central horizon street gap open
      const h = 6 + rand() * 9;
      list.push({
        pos: [x, h / 2 - 4.8, -22 - rand() * 6],
        size: [1.8 + rand() * 1.4, h, 2.0],
        variant: (i % 3) as 0 | 1 | 2,
        hasBeacon: i % 3 === 0,
      });
    }

    return list;
  }, []);

  useFrame((state) => {
    if (!beaconsRef.current) return;
    const t = state.clock.elapsedTime;
    beaconsRef.current.children.forEach((child, idx) => {
      const pulse = 0.45 + 0.55 * Math.sin(t * 2.6 + idx * 1.3);
      child.scale.setScalar(0.8 + pulse * 0.5);
    });
  });

  return (
    <group>
      {/* Skyscraper Blocks */}
      {buildings.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            map={textures[b.variant]}
            roughness={0.85}
            metalness={0.2}
          />
        </mesh>
      ))}

      {/* Rooftop Pulsing Beacons */}
      <group ref={beaconsRef}>
        {buildings
          .filter((b) => b.hasBeacon)
          .map((b, idx) => (
            <mesh
              key={idx}
              position={[b.pos[0], b.pos[1] + b.size[1] / 2 + 0.14, b.pos[2]]}
            >
              <sphereGeometry args={[0.09, 10, 10]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? primaryColor : accentColor}
                transparent
                opacity={0.95}
              />
            </mesh>
          ))}
      </group>

      {/* Dark Reflective Street Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.8, -8]}>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial
          color="#06060c"
          roughness={0.35}
          metalness={0.65}
        />
      </mesh>

      {/* Crimson / Primary Ground Spotlight Pool down central street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.78, -6.5]}>
        <circleGeometry args={[5.2, 48]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
