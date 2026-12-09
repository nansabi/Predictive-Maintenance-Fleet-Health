"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SignalBeam3DProps {
  primaryColor: string;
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

export function SignalBeam3D({ primaryColor }: SignalBeam3DProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const count = 90;
  const { basePositions, speeds } = useMemo(() => {
    const rand = mulberry32(7731);
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = rand() * 0.72;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = -4.6 + rand() * 7.8;
      pos[i * 3 + 2] = -11.5 + Math.sin(angle) * radius;
      spd[i] = 0.7 + rand() * 1.4;
    }

    return { basePositions: pos, speeds: spd };
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const attr = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += delta * speeds[i];
      if (arr[i * 3 + 1] > 3.4) {
        arr[i * 3 + 1] = -4.6;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <group>
      {/* Volumetric Rising Signal Column */}
      <mesh position={[0, -0.8, -11.5]}>
        <cylinderGeometry args={[0.45, 1.35, 8.2, 24, 1, true]} />
        <meshBasicMaterial
          color={primaryColor}
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Rising Particle Stream */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[basePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={primaryColor}
          size={0.18}
          transparent
          opacity={0.82}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
