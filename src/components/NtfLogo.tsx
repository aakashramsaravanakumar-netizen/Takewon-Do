"use client";

import React from "react";

interface NtfLogoProps {
  size?: number;
  className?: string;
}

export function NtfLogo({ size = 56, className = "" }: NtfLogoProps) {
  const topArcId = React.useId();
  const bottomArcId = React.useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="National Taekwon-Do Federation Emblem"
    >
      {/* Outer charcoal & gold border */}
      <circle cx="100" cy="100" r="97" fill="#111827" stroke="#D4AF37" strokeWidth="4" />
      <circle cx="100" cy="100" r="90" fill="#FFFFFF" stroke="#1A6B5C" strokeWidth="3" />

      {/* Inner circular emblem field */}
      <circle cx="100" cy="100" r="64" fill="#111827" stroke="#D62839" strokeWidth="3" />

      {/* Green Star backdrop */}
      <path
        d="M100 40 L114.5 76 L154 78 L123 102 L133 140 L100 119 L67 140 L77 102 L46 78 L85.5 76 Z"
        fill="#1A6B5C"
        stroke="#2A9D8F"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Crimson inner circle behind fist */}
      <circle cx="100" cy="96" r="27" fill="#D62839" stroke="#FFFFFF" strokeWidth="2" />

      {/* Stylized Martial Arts Fist */}
      <g transform="translate(81, 76)" fill="#FFFFFF">
        {/* Knuckles / fingers */}
        <rect x="4" y="4" width="7" height="14" rx="3" />
        <rect x="12" y="2" width="7" height="16" rx="3" />
        <rect x="20" y="3" width="7" height="15" rx="3" />
        <rect x="28" y="6" width="6" height="12" rx="3" />
        {/* Palm & Thumb */}
        <path d="M4 17 H34 V28 C34 32 30 35 26 35 H12 C7 35 4 32 4 27 Z" />
        <path d="M2 19 C2 16 6 15 10 17 L18 21 C20 22 19 26 16 26 H7 C3 26 2 23 2 19 Z" fill="#111827" />
        <path d="M3 19 C3 17 6 16 9 18 L16 21 C18 22 17 25 14 25 H7 C4 25 3 22 3 19 Z" fill="#FFFFFF" />
        {/* Wrist */}
        <rect x="10" y="36" width="18" height="5" rx="2" fill="#D4AF37" />
      </g>

      {/* Korean Hangul 태권도 inside inner bottom */}
      <text
        x="100"
        y="153"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="900"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-kr), sans-serif" }}
      >
        태권도
      </text>

      {/* Curved outer ring text */}
      <defs>
        <path id={topArcId} d="M 24,100 A 76,76 0 1,1 176,100" />
        <path id={bottomArcId} d="M 20,104 A 80,80 0 0,0 180,104" />
      </defs>

      <text
        fill="#111827"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="2.2"
        style={{ fontFamily: "var(--font-display), sans-serif" }}
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          NATIONAL TAEKWON-DO
        </textPath>
      </text>

      <text
        fill="#D62839"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="3.2"
        style={{ fontFamily: "var(--font-display), sans-serif" }}
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          • FEDERATION •
        </textPath>
      </text>
    </svg>
  );
}
