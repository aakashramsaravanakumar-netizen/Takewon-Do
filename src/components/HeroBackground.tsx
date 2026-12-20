"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface EmberParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vxDrift: number;
  phase: number;
  alpha: number;
  color: string;
}

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mouse parallax for the Korean Hangul watermark ("태권도")
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 45, damping: 20 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 45, damping: 20 });

  // Scroll parallax
  const { scrollY } = useScroll();
  const scrollShiftY = useTransform(scrollY, [0, 700], [0, 90]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (shouldReduceMotion) return;
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      rawMouseX.set(nx * -36);
      rawMouseY.set(ny * -24);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [rawMouseX, rawMouseY, shouldReduceMotion]);

  // 60fps Rising Ember Sparks & Energy Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || shouldReduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const isMobile = () => width < 768;
    const colors = ["#E63946", "#D62839", "#D4AF37", "#2A9D8F"];

    const createEmber = (randomY = false): EmberParticle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
      r: isMobile() ? 1.1 + Math.random() * 1.6 : 1.4 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.75,
      vxDrift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55,
      color: colors[Math.floor(Math.random() * colors.length)],
    });

    const targetCount = isMobile() ? 16 : 38;
    const embers: EmberParticle[] = Array.from({ length: targetCount }, () =>
      createEmber(true)
    );

    const onResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    window.addEventListener("resize", onResize);

    let tick = 0;
    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.y -= p.vy;
        p.x += p.vxDrift + Math.sin(tick + p.phase) * 0.28;

        if (p.y < -16) {
          embers[i] = createEmber(false);
          continue;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Fade near top edge for smooth exit
        const edgeFade = Math.min(1, p.y / (height * 0.22));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * edgeFade;
        ctx.fill();

        // Subtle ember halo on desktop
        if (!isMobile() && p.r > 2.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * edgeFade * 0.16;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* 1. Animated Dark Teal-to-Charcoal Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B161A] via-[#111827] to-[#0D1F1C]" />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ["-6%", "8%", "-6%"],
                y: ["-4%", "6%", "-4%"],
                scale: [1, 1.14, 1],
                opacity: [0.45, 0.7, 0.45],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-28 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(26,107,92,0.75)_0%,rgba(42,157,143,0.22)_45%,transparent_72%)] blur-3xl will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ["6%", "-8%", "6%"],
                y: ["5%", "-5%", "5%"],
                scale: [1.05, 0.94, 1.05],
                opacity: [0.35, 0.6, 0.35],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-36 left-1/4 w-[38rem] h-[38rem] rounded-full bg-[radial-gradient(circle,rgba(42,157,143,0.45)_0%,rgba(17,24,39,0.8)_55%,transparent_75%)] blur-3xl will-change-transform"
      />

      {/* Subtle dojang grid */}
      <div className="absolute inset-0 bg-dojang-grid opacity-60" />

      {/* 2. Large Glowing Crimson Rising Sun Motif Behind Martial Arts Silhouette */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-10%] lg:right-[3%] top-1/2 -translate-y-1/2 w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem] lg:w-[40rem] lg:h-[40rem] rounded-full bg-[radial-gradient(circle,rgba(230,57,70,0.68)_0%,rgba(214,40,57,0.34)_44%,rgba(214,40,57,0.08)_68%,transparent_78%)] blur-2xl will-change-transform"
      />

      {/* 3. Slow-Moving Low-Opacity Korean Hangul Watermark ("태권도") with Mouse & Scroll Parallax */}
      <motion.div
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
        }}
        className="absolute inset-0 flex items-center justify-center lg:justify-start lg:pl-12"
      >
        <motion.div
          style={{ y: scrollShiftY }}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [-14, 14, -14],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="will-change-transform"
        >
          <span
            className="block text-[9rem] sm:text-[14rem] lg:text-[19rem] font-black tracking-tight text-white/[0.05] sm:text-white/[0.065] leading-none whitespace-nowrap"
            style={{ fontFamily: "var(--font-kr), sans-serif" }}
          >
            태권도
          </span>
        </motion.div>
      </motion.div>

      {/* 4. Softly Rising Energy Particles / Ember Sparks */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 5. Dark Translucent Overlay (45% black) for Sharp Foreground Contrast */}
      <div className="absolute inset-0 bg-black/45" />
    </div>
  );
}
