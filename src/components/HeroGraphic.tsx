"use client";

import React from "react";
import { motion } from "framer-motion";

export function HeroGraphic() {
  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Outer rotating geometric ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute inset-4 rounded-full border border-dashed border-white/20"
      />

      {/* Secondary emerald/gold ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        className="absolute inset-10 rounded-full border border-[#2A9D8F]/35"
      />

      {/* Crimson Rising Sun Motif */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-[78%] h-[78%] rounded-full bg-gradient-to-br from-[#E63946] via-[#D62839] to-[#8E111E] shadow-[0_0_90px_rgba(214,40,57,0.55)] flex items-center justify-center overflow-hidden"
      >
        {/* Subtle sun rays */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.28) 0deg 8deg, transparent 8deg 24deg)",
          }}
        />

        {/* Korean Characters 태권도 inside rising sun */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="absolute top-6 right-7 text-right pointer-events-none"
        >
          <span
            className="block text-3xl sm:text-4xl font-black tracking-wider text-white/90 drop-shadow-md"
            style={{ fontFamily: "var(--font-kr), sans-serif" }}
          >
            태권도
          </span>
          <span className="block text-[10px] uppercase tracking-[0.28em] text-amber-200 font-semibold">
            ITF • EST. 1955
          </span>
        </motion.div>

        {/* Bottom horizon accent */}
        <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#111827]/75 to-transparent" />
      </motion.div>

      {/* Bold Martial Arts High-Kick Silhouette SVG */}
      <motion.svg
        initial={{ x: -30, y: 20, opacity: 0, scale: 0.92 }}
        animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        viewBox="0 0 420 420"
        className="relative z-10 w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Taekwon-Do High Kick Silhouette"
      >
        {/* Dynamic kinetic kick trail */}
        <motion.path
          d="M 110 270 Q 210 155 368 72"
          stroke="#D4AF37"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ delay: 0.5, duration: 0.9 }}
        />

        {/* High-Kick Martial Artist Silhouette (Dobok + Black Belt) */}
        <g>
          {/* Head */}
          <circle cx="150" cy="148" r="22" fill="#111827" />
          {/* Headband tail */}
          <path d="M129 144 L106 135 L112 147 Z" fill="#FFFFFF" opacity="0.9" />

          {/* Upper torso leaning back for side/high kick */}
          <path
            d="M150 172 C136 184 126 212 128 242 L176 250 C182 220 182 192 168 172 Z"
            fill="#111827"
          />

          {/* Raised guard arm (left/back) */}
          <path
            d="M138 182 L94 198 L82 170 L98 164 L106 182 L132 174 Z"
            fill="#111827"
          />

          {/* Forward striking/balance arm */}
          <path
            d="M168 185 L214 206 L228 192 L218 182 L206 192 L174 175 Z"
            fill="#111827"
          />

          {/* Standing leg (grounded left leg) */}
          <path
            d="M130 242 L114 316 L104 368 L128 372 L138 320 L156 250 Z"
            fill="#111827"
          />
          {/* Standing foot */}
          <path d="M104 366 L142 368 L142 378 L98 376 Z" fill="#111827" />

          {/* Explosive High Kick Leg extending to upper right */}
          <path
            d="M168 238 L256 168 L354 88 L368 104 L276 190 L176 256 Z"
            fill="#111827"
          />
          {/* Kicking foot blade (Yop Chagi) */}
          <path
            d="M352 88 L382 68 L392 84 L364 106 Z"
            fill="#111827"
          />

          {/* Crisp White Dobok Collar V-neck */}
          <path
            d="M148 172 L158 198 L168 172"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Black Belt with Gold Trim & Flowing Ends */}
          <path
            d="M126 236 Q152 246 180 244 L178 254 Q150 256 124 246 Z"
            fill="#D4AF37"
          />
          <path
            d="M148 248 L136 286 L146 289 L157 250 Z"
            fill="#111827"
            stroke="#D4AF37"
            strokeWidth="1.5"
          />
          <path
            d="M158 249 L172 288 L162 292 L149 250 Z"
            fill="#111827"
            stroke="#D4AF37"
            strokeWidth="1.5"
          />
        </g>
      </motion.svg>

      {/* Floating ITF Affiliation Pill */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 bg-[#111827]/95 backdrop-blur-md border border-[#D4AF37]/50 px-5 py-2 rounded-full shadow-xl flex items-center gap-2.5 whitespace-nowrap"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#2A9D8F] animate-pulse" />
        <span className="text-xs font-bold tracking-widest uppercase text-white">
          ITF UK Affiliated <span className="text-[#D4AF37]">MO#466</span>
        </span>
      </motion.div>
    </div>
  );
}
