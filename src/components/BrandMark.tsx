import React from "react";

interface BrandMarkProps {
  className?: string;
  size?: number;
}

export function BrandMark({ className = "", size = 44 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer structural frame */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        stroke="#D99A35"
        strokeWidth="2.5"
      />
      {/* Inner architectural datum frame */}
      <rect
        x="10"
        y="10"
        width="44"
        height="44"
        stroke="#D99A35"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      {/* Structural S monogram */}
      <path
        d="M42.5 21.5C42.5 18.2 38.2 16 32 16C25.5 16 21.5 18.9 21.5 23C21.5 27.3 25.8 29.1 32.5 30.6C39.2 32.1 43.5 34.1 43.5 39.5C43.5 44.6 38.8 48 31.8 48C24.8 48 20.5 44.8 20.2 40.5"
        stroke="#D99A35"
        strokeWidth="4.2"
        strokeLinecap="square"
      />
      {/* Precision drafting corner accent */}
      <rect x="46" y="13" width="5" height="5" fill="#D99A35" />
    </svg>
  );
}
