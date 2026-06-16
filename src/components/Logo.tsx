import React from "react";

interface LogoProps {
  variant?: "full" | "horizontal" | "icon" | "footer";
  className?: string;
}

export default function Logo({ variant = "full", className = "w-auto h-12" }: LogoProps) {
  // SVG gradients definitions
  const defs = (
    <defs>
      {/* Gradients for B shape */}
      <linearGradient id="logo-b-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563eb" /> {/* Darker blue */}
        <stop offset="30%" stopColor="#4f46e5" /> {/* Indigo */}
        <stop offset="70%" stopColor="#9333ea" /> {/* Purple */}
        <stop offset="100%" stopColor="#ea580c" /> {/* Warm Orange */}
      </linearGradient>

      {/* Gradient for the Infinity symbol */}
      <linearGradient id="logo-inf-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#ea580c" /> {/* Orange */}
        <stop offset="30%" stopColor="#ec4899" /> {/* Pink */}
        <stop offset="65%" stopColor="#a855f7" /> {/* Purple */}
        <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan */}
      </linearGradient>

      {/* Gradients for individual pixel blocks to look super clean */}
      <linearGradient id="blue-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="purple-pink-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9333ea" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
      <linearGradient id="orange-red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ef4444" />
      </linearGradient>
      <linearGradient id="green-teal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
    </defs>
  );

  // Render just the graphic mark
  const renderIcon = () => (
    <svg
      viewBox="0 0 160 120"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {defs}

      {/* Group containing B and the pixel explosion */}
      <g>
        {/* The Letter B - Perfectly proportioned custom path */}
        <path
          d="M60 20 H92 C104 20 110 26 110 34.5 C110 42 104.5 46.5 95 47.5 C107 48.5 113.5 54 113.5 64 C113.5 74.5 106 81 92 81 H60 V20ZM73.5 31.5 V46 H89 C94.5 46 97.5 43.5 97.5 38.5 C97.5 34 94 31.5 89 31.5 H73.5ZM73.5 57 V69.5 H90.5 C96.5 69.5 100 66.5 100 63 C100 59.5 96.5 57 90.5 57 H73.5Z"
          fill="url(#logo-b-grad)"
        />

        {/* Pixel explosion on the left of B */}
        {/* Top-left orange pixel block */}
        <rect x="47" y="32" width="5.5" height="5.5" fill="url(#orange-red-grad)" rx="1" />
        <rect x="49" y="44" width="4.5" height="4.5" fill="url(#purple-pink-grad)" rx="1" />
        <rect x="36" y="41" width="5" height="5" fill="url(#orange-red-grad)" rx="1" />
        
        {/* Core blue/indigo dispersed pixels */}
        <rect x="52" y="56" width="5.5" height="5.5" fill="url(#blue-cyan-grad)" rx="1" />
        <rect x="45" y="62" width="5" height="5" fill="url(#blue-cyan-grad)" rx="1" />
        <rect x="38" y="51" width="4.5" height="4.5" fill="url(#purple-pink-grad)" rx="1" />
        <rect x="50" y="70" width="5.5" height="5.5" fill="url(#green-teal-grad)" rx="1" />
        <rect x="42" y="75" width="5" height="5" fill="url(#green-teal-grad)" rx="1" />
        <rect x="58" y="76" width="4.5" height="4.5" fill="url(#blue-cyan-grad)" rx="1" />

        {/* The horizontal Infinity Loop wrapping around B's waist */}
        {/* Mathematically defined figure-8 infinity curve */}
        <path
          d="M 85 53.5 C 72 40.5, 58 40.5, 51 47 C 44 54, 44 65, 51 71 C 58 78, 72 78, 85 65.5 C 98 78, 112 78, 119 71 C 126 65, 126 54, 119 47 C 112 40.5, 98 40.5, 85 53.5 Z"
          stroke="url(#logo-inf-grad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="drop-shadow-lg"
        />
      </g>
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className={`${className} flex items-center justify-center`}>
        {renderIcon()}
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {/* Icon Mark */}
        <div className="w-10 h-10 flex-shrink-0">
          {renderIcon()}
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <span className="font-display text-xl font-bold tracking-wider text-white">
            BILFINITY
          </span>
          <span className="text-[9px] font-mono tracking-widest text-[#a855f7] font-semibold -mt-1 uppercase">
            Infinite Possibilities
          </span>
        </div>
      </div>
    );
  }

  // Full stacked logo with company name and tagline
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Dynamic Graphic Icon */}
      <div className="w-28 h-20 -mb-2">
        {renderIcon()}
      </div>

      {/* BILFINITY text in custom stylized letters similar to image */}
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-black tracking-[0.25em] text-[#1e293b] dark:text-white flex items-center justify-center translate-x-[0.125em]">
          <span>B</span>
          <span>I</span>
          <span>L</span>
          <span className="text-[#a855f7]">F</span>
          <span className="text-[#06b6d4]">I</span>
          <span className="text-[#10b981]">N</span>
          <span className="text-[#f97316]">I</span>
          <span className="text-[#ef4444]">T</span>
          <span className="text-[#ec4899]">Y</span>
        </h2>

        {/* Tagline separator lines */}
        <div className="flex items-center justify-center gap-2 max-w-xs mx-auto">
          {/* Left indicator line */}
          <div className="h-[1.5px] w-6 bg-gradient-to-r from-blue-500 to-purple-500" />
          
          <p className="text-[8px] font-mono font-black text-zinc-400 tracking-wider uppercase whitespace-nowrap">
            INFINITE POSSIBILITIES. REAL RESULTS.
          </p>

          {/* Right indicator line */}
          <div className="h-[1.5px] w-6 bg-gradient-to-r from-orange-500 to-pink-500" />
        </div>
      </div>
    </div>
  );
}
