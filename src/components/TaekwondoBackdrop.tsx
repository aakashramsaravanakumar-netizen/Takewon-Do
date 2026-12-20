"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Flame, Pause, Play, Sparkles } from "lucide-react";

type EnergyTheme = "federation" | "blackbelt" | "calm";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  shape: "circle" | "shard";
  rotation: number;
  vRot: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  label?: string;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

const TENETS_KO = [
  { ko: "태권도", en: "TAEKWON-DO" },
  { ko: "예의", en: "COURTESY" },
  { ko: "염치", en: "INTEGRITY" },
  { ko: "인내", en: "PERSEVERANCE" },
  { ko: "극기", en: "SELF-CONTROL" },
  { ko: "백절불굴", en: "INDOMITABLE SPIRIT" },
];

const THEME_COLORS: Record<EnergyTheme, string[]> = {
  federation: ["#1A6B5C", "#2A9D8F", "#D62839", "#D4AF37"],
  blackbelt: ["#D4AF37", "#F59E0B", "#E63946", "#111827"],
  calm: ["#2A9D8F", "#1A6B5C", "#94A3B8"],
};

export function TaekwondoBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [theme, setTheme] = useState<EnergyTheme>("federation");
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const themeRef = useRef<EnergyTheme>(theme);
  const enabledRef = useRef<boolean>(enabled);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  });
  const kickY1 = useTransform(smoothProgress, [0, 1], [0, -140]);
  const kickY2 = useTransform(smoothProgress, [0, 1], [40, -180]);
  const kickRotate = useTransform(smoothProgress, [0, 1], [-6, 8]);

  const triggerBurstRef = useRef<((x: number, y: number, label?: string) => void) | null>(
    null
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const shockwaves: Shockwave[] = [];
    const trail: TrailPoint[] = [];

    // Ambient floating nodes for subtle Taekwon-Do sine-wave energy
    const ambientNodes = Array.from({ length: 22 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.5 + (i % 3),
      colorIdx: i,
    }));

    const pointer = { x: width / 2, y: height / 2, active: false };
    let tick = 0;

    function spawnStrikeBurst(x: number, y: number, label?: string) {
      if (!enabledRef.current) return;
      const palette = THEME_COLORS[themeRef.current];

      shockwaves.push({
        x,
        y,
        radius: 6,
        maxRadius: themeRef.current === "calm" ? 65 : 105,
        alpha: 0.75,
        color: palette[2] || "#D62839",
        label,
      });

      shockwaves.push({
        x,
        y,
        radius: 2,
        maxRadius: themeRef.current === "calm" ? 45 : 70,
        alpha: 0.55,
        color: palette[0],
      });

      const count = themeRef.current === "calm" ? 8 : 16;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.2 + Math.random() * 4.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2.5 + Math.random() * 4,
          alpha: 0.9,
          decay: 0.022 + Math.random() * 0.015,
          color: palette[i % palette.length],
          shape: i % 2 === 0 ? "shard" : "circle",
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
        });
      }
    }

    triggerBurstRef.current = spawnStrikeBurst;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      setMouseParallax({
        x: (e.clientX / Math.max(width, 1) - 0.5) * 24,
        y: (e.clientY / Math.max(height, 1) - 0.5) * 24,
      });

      if (!enabledRef.current) return;
      trail.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (trail.length > 18) trail.shift();

      // Subtle motion sparks on fast movement
      if (Math.random() < 0.22 && themeRef.current !== "calm") {
        const palette = THEME_COLORS[themeRef.current];
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.4,
          size: 1.8 + Math.random() * 2,
          alpha: 0.55,
          decay: 0.03,
          color: palette[Math.floor(Math.random() * palette.length)],
          shape: "circle",
          rotation: 0,
          vRot: 0,
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!enabledRef.current) return;
      const tenets = ["태권도", "KIAI!", "예의", "인내", "극기"];
      const pick =
        Math.random() < 0.4
          ? tenets[Math.floor(Math.random() * tenets.length)]
          : undefined;
      spawnStrikeBurst(e.clientX, e.clientY, pick);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      if (enabledRef.current) {
        const palette = THEME_COLORS[themeRef.current];

        // 1. Subtle ITF Sine-Wave Ribbons across bottom/mid viewport
        for (let w = 0; w < 2; w++) {
          ctx.beginPath();
          const baseY = height * (w === 0 ? 0.82 : 0.88);
          const amp = themeRef.current === "calm" ? 12 : 20 + w * 8;
          for (let x = 0; x <= width; x += 24) {
            const pointerInfluence = pointer.active
              ? Math.exp(-Math.abs(x - pointer.x) / 220) *
                ((pointer.y - baseY) * 0.06)
              : 0;
            const y =
              baseY +
              Math.sin(x * 0.006 + tick * (1.2 + w * 0.4) + w * 2) * amp +
              pointerInfluence;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = w === 0 ? palette[0] : palette[2] || palette[1];
          ctx.globalAlpha = 0.09;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // 2. Ambient particles + magnetic connection lines near pointer
        for (let i = 0; i < ambientNodes.length; i++) {
          const n = ambientNodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0) n.x = width;
          if (n.x > width) n.x = 0;
          if (n.y < 0) n.y = height;
          if (n.y > height) n.y = 0;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              // Subtle attraction + vector line
              n.x += (dx / dist) * 0.28;
              n.y += (dy / dist) * 0.28;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = palette[n.colorIdx % palette.length];
              ctx.globalAlpha = (1 - dist / 170) * 0.18;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = palette[n.colorIdx % palette.length];
          ctx.globalAlpha = 0.18;
          ctx.fill();
        }

        // 3. Kick-arc pointer motion ribbon
        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            p0.age += 1;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = i % 2 === 0 ? palette[2] || palette[0] : palette[1];
            ctx.globalAlpha = (i / trail.length) * 0.26;
            ctx.lineWidth = (i / trail.length) * 3.5;
            ctx.lineCap = "round";
            ctx.stroke();
          }
          // Trim aged trail points
          while (trail.length > 0 && trail[0].age > 24) {
            trail.shift();
          }
        }

        // 4. Click Shockwaves
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const s = shockwaves[i];
          s.radius += (s.maxRadius - s.radius) * 0.14 + 1.5;
          s.alpha *= 0.92;

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = s.alpha;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          if (s.label && s.alpha > 0.18) {
            ctx.font = "800 13px sans-serif";
            ctx.fillStyle = s.color;
            ctx.globalAlpha = Math.min(1, s.alpha * 1.15);
            ctx.textAlign = "center";
            ctx.fillText(s.label, s.x, s.y - s.radius * 0.55);
          }

          if (s.alpha < 0.03 || s.radius >= s.maxRadius) {
            shockwaves.splice(i, 1);
          }
        }

        // 5. Kinetic Board-Break Shards & Sparks
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy = p.vy * 0.96 + 0.04;
          p.rotation += p.vRot;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;

          if (p.shape === "shard") {
            ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  function handleDemoKickBurst() {
    if (!enabled) setEnabled(true);
    const w = window.innerWidth;
    const h = window.innerHeight;
    setTimeout(() => {
      triggerBurstRef.current?.(w * 0.5, h * 0.45, "태권도!");
      setTimeout(() => {
        triggerBurstRef.current?.(w * 0.35, h * 0.55, "KIAI!");
      }, 140);
      setTimeout(() => {
        triggerBurstRef.current?.(w * 0.65, h * 0.38, "ITF");
      }, 280);
    }, 30);
  }

  function cycleTheme() {
    setTheme((prev) =>
      prev === "federation"
        ? "blackbelt"
        : prev === "blackbelt"
        ? "calm"
        : "federation"
    );
  }

  return (
    <>
      {/* Fixed Interactive Background Silhouettes & Floating Korean Tenets */}
      {enabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-20 overflow-hidden select-none"
        >
          {/* Floating Silhouette 1: Side Piercing Kick (Yop Chagi) */}
          <motion.div
            style={{
              y: kickY1,
              rotate: kickRotate,
              x: mouseParallax.x * -0.7,
            }}
            className="absolute top-[14%] -left-10 sm:left-4 w-36 h-36 sm:w-56 sm:h-56 opacity-[0.04] sm:opacity-[0.06]"
          >
            <svg viewBox="0 0 240 240" fill="none" className="w-full h-full">
              <circle cx="82" cy="70" r="14" fill="#1A6B5C" />
              <path
                d="M80 86 C70 98 68 124 72 140 L98 144 C102 124 102 100 92 86 Z"
                fill="#1A6B5C"
              />
              {/* Guard arms */}
              <path
                d="M72 96 L46 106 L42 90 L52 88 L56 96 L70 90 Z"
                fill="#D62839"
              />
              {/* Standing leg */}
              <path d="M72 140 L60 206 L74 208 L88 144 Z" fill="#1A6B5C" />
              {/* Side kick leg */}
              <path
                d="M94 136 L160 100 L216 74 L222 86 L166 116 L98 148 Z"
                fill="#D62839"
              />
            </svg>
          </motion.div>

          {/* Floating Silhouette 2: Jumping / Flying Kick (Twimyo Chagi) */}
          <motion.div
            style={{
              y: kickY2,
              x: mouseParallax.x * 0.9,
            }}
            className="absolute bottom-[12%] -right-8 sm:right-6 w-40 h-40 sm:w-64 sm:h-64 opacity-[0.04] sm:opacity-[0.06]"
          >
            <svg viewBox="0 0 260 260" fill="none" className="w-full h-full">
              <circle cx="152" cy="76" r="15" fill="#D62839" />
              <path
                d="M144 92 L126 144 L156 150 L168 96 Z"
                fill="#1A6B5C"
              />
              {/* Tuck leg */}
              <path d="M128 142 L106 180 L124 196 L136 184 L124 176 L142 148 Z" fill="#1A6B5C" />
              {/* Extended flying kick */}
              <path
                d="M150 140 L84 102 L34 78 L28 90 L80 120 L144 154 Z"
                fill="#D62839"
              />
            </svg>
          </motion.div>

          {/* Drifting Korean Tenet Watermarks */}
          <div className="hidden md:block">
            {TENETS_KO.map((t, idx) => (
              <motion.div
                key={t.ko}
                animate={{
                  y: [0, idx % 2 === 0 ? -14 : 14, 0],
                  opacity: [0.05, 0.09, 0.05],
                }}
                transition={{
                  duration: 6 + idx * 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  top: `${16 + idx * 14}%`,
                  left: idx % 2 === 0 ? `${5 + (idx % 3) * 4}%` : undefined,
                  right: idx % 2 === 1 ? `${4 + (idx % 3) * 4}%` : undefined,
                  transform: `translate(${mouseParallax.x * 0.35}px, ${
                    mouseParallax.y * 0.35
                  }px)`,
                }}
                className="absolute text-center"
              >
                <span
                  className="block text-2xl lg:text-3xl font-black text-[#1A6B5C]"
                  style={{ fontFamily: "var(--font-kr), sans-serif" }}
                >
                  {t.ko}
                </span>
                <span className="block text-[9px] font-bold tracking-[0.25em] text-[#D62839]">
                  {t.en}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Pointer/Click Kinetic Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-30"
      />

      {/* Compact Interactive Dojang FX Control Pill */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 bg-[#111827]/90 backdrop-blur-md text-white px-2.5 py-1.5 rounded-full border border-white/15 shadow-xl text-[11px] font-bold">
        <button
          type="button"
          onClick={handleDemoKickBurst}
          title="Trigger Taekwon-Do Strike Shockwave"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D62839] hover:bg-[#E63946] text-white transition-colors cursor-pointer"
        >
          <Flame className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Strike FX</span>
        </button>

        <button
          type="button"
          onClick={cycleTheme}
          title="Switch Kinetic Aura Palette"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 transition-colors cursor-pointer capitalize"
        >
          <Sparkles className="w-3 h-3" />
          <span>{theme}</span>
        </button>

        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          title={enabled ? "Pause Background FX" : "Enable Background FX"}
          aria-label={enabled ? "Pause Background FX" : "Enable Background FX"}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 transition-colors cursor-pointer"
        >
          {enabled ? (
            <Pause className="w-3 h-3" />
          ) : (
            <Play className="w-3 h-3" />
          )}
        </button>
      </div>
    </>
  );
}
