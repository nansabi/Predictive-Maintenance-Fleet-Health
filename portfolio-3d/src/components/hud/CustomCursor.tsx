"use client";

import { useEffect, useRef } from "react";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

interface Point {
  x: number;
  y: number;
}

export function CustomCursor() {
  const suitId = useThemeStore((s) => s.suitId);
  const sfxEnabled = useThemeStore((s) => s.sfxEnabled);
  const suit = SUITS[suitId];

  const reticleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const suitRef = useRef(suit);
  const sfxRef = useRef(sfxEnabled);

  useEffect(() => {
    suitRef.current = suit;
  }, [suit]);

  useEffect(() => {
    sfxRef.current = sfxEnabled;
  }, [sfxEnabled]);

  useEffect(() => {
    const isCoarse = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduced) return;

    document.documentElement.classList.add("custom-cursor-active");

    const canvas = canvasRef.current;
    const reticle = reticleRef.current;
    if (!canvas || !reticle) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const trail: Point[] = [];
    let rafId = 0;
    let isHover = false;
    let isClicking = false;
    let lastMove = performance.now();
    let audioCtx: AudioContext | null = null;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMove = (e: MouseEvent) => {
      lastMove = performance.now();
      reticle.style.opacity = "1";
      const scale = isClicking ? 0.78 : isHover ? 1.32 : 1;
      reticle.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${scale})`;

      trail.unshift({ x: e.clientX, y: e.clientY });
      if (trail.length > 26) trail.pop();
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      isHover = Boolean(
        target?.closest("a, button, input, textarea, [role='button']")
      );
    };

    const handleDown = () => {
      isClicking = true;
      if (sfxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          if (!audioCtx) audioCtx = new AudioCtx();
          if (audioCtx.state === "suspended") audioCtx.resume();
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(1040, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.04);
          gain.gain.setValueAtTime(0.035, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.05);
        }
      }
    };

    const handleUp = () => {
      isClicking = false;
    };

    const handleLeave = () => {
      reticle.style.opacity = "0";
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const activeSuit = suitRef.current;
      const age = performance.now() - lastMove;
      const alpha = Math.max(0, 1 - age / 900);

      if (trail.length > 2 && alpha > 0) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length - 1; i++) {
          const midX = (trail[i].x + trail[i + 1].x) / 2;
          const midY = (trail[i].y + trail[i + 1].y) / 2;
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, midX, midY);
        }
        ctx.strokeStyle = activeSuit.primary;
        ctx.lineWidth = isHover ? 2.2 : 1.5;
        ctx.globalAlpha = alpha * 0.72;
        ctx.shadowColor = activeSuit.glow;
        ctx.shadowBlur = 8;
        ctx.stroke();

        // Anchor node at tail end
        const tail = trail[trail.length - 1];
        ctx.beginPath();
        ctx.arc(tail.x, tail.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = activeSuit.accent;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9998] pointer-events-none hidden md:block"
      />
      <div
        ref={reticleRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:flex items-center justify-center h-5 w-5 rounded-full border opacity-0 transition-[border-color,box-shadow] duration-150"
        style={{
          borderColor: suit.accent,
          backgroundColor: `${suit.accent}33`,
          boxShadow: `0 0 12px ${suit.accent}, 0 0 22px ${suit.primary}88`,
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: "#ffffff" }}
        />
      </div>
    </>
  );
}
