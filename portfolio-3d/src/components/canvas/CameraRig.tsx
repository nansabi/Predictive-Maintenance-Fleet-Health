"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GRAPH_NODES } from "@/data/portfolio";

interface CameraRigProps {
  selectedNodeId: string | null;
  activeSection: string;
}

interface Keyframe {
  progress: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const KEYFRAMES: Keyframe[] = [
  { progress: 0.0, pos: [0.0, 0.5, 6.2], lookAt: [0.0, 0.25, -3.5] },
  { progress: 0.2, pos: [-1.1, 0.1, 3.8], lookAt: [0.0, -0.3, -5.5] },
  { progress: 0.45, pos: [1.3, -0.35, 2.2], lookAt: [0.0, -0.9, -7.5] },
  { progress: 0.72, pos: [-0.9, -0.7, 0.8], lookAt: [0.0, -1.2, -9.5] },
  { progress: 1.0, pos: [0.0, -1.4, -2.5], lookAt: [0.0, -1.1, -11.5] },
];

export function CameraRig({ selectedNodeId }: CameraRigProps) {
  const targetPos = useRef(new THREE.Vector3(0, 0.5, 6.2));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.25, -3.5));
  const currentLookAt = useRef(new THREE.Vector3(0, 0.25, -3.5));

  const nodeMap = useMemo(() => {
    const map = new Map<string, [number, number, number]>();
    for (const node of GRAPH_NODES) {
      map.set(node.id, node.position);
    }
    return map;
  }, []);

  useFrame((state, delta) => {
    const cam = state.camera;
    let scrollProgress = 0;
    if (typeof window !== "undefined") {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    }

    let k0 = KEYFRAMES[0];
    let k1 = KEYFRAMES[KEYFRAMES.length - 1];
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (
        scrollProgress >= KEYFRAMES[i].progress &&
        scrollProgress <= KEYFRAMES[i + 1].progress
      ) {
        k0 = KEYFRAMES[i];
        k1 = KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, k1.progress - k0.progress);
    const localT = THREE.MathUtils.smoothstep(
      (scrollProgress - k0.progress) / span,
      0,
      1
    );

    const px = THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], localT);
    const py = THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], localT);
    const pz = THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], localT);

    let lx = THREE.MathUtils.lerp(k0.lookAt[0], k1.lookAt[0], localT);
    let ly = THREE.MathUtils.lerp(k0.lookAt[1], k1.lookAt[1], localT);
    const lz = THREE.MathUtils.lerp(k0.lookAt[2], k1.lookAt[2], localT);

    const parallaxX = state.pointer.x * 0.55;
    const parallaxY = state.pointer.y * 0.32;

    if (selectedNodeId) {
      const nPos = nodeMap.get(selectedNodeId);
      if (nPos) {
        lx = THREE.MathUtils.lerp(lx, nPos[0] * 0.3, 0.35);
        ly = THREE.MathUtils.lerp(ly, nPos[1] * 0.3, 0.35);
      }
    }

    targetPos.current.set(px + parallaxX, py + parallaxY, pz);
    targetLookAt.current.set(lx, ly, lz);

    cam.position.set(
      THREE.MathUtils.damp(cam.position.x, targetPos.current.x, 3.6, delta),
      THREE.MathUtils.damp(cam.position.y, targetPos.current.y, 3.6, delta),
      THREE.MathUtils.damp(cam.position.z, targetPos.current.z, 3.6, delta)
    );

    currentLookAt.current.x = THREE.MathUtils.damp(
      currentLookAt.current.x,
      targetLookAt.current.x,
      4.2,
      delta
    );
    currentLookAt.current.y = THREE.MathUtils.damp(
      currentLookAt.current.y,
      targetLookAt.current.y,
      4.2,
      delta
    );
    currentLookAt.current.z = THREE.MathUtils.damp(
      currentLookAt.current.z,
      targetLookAt.current.z,
      4.2,
      delta
    );

    cam.lookAt(currentLookAt.current);
  });

  return null;
}
