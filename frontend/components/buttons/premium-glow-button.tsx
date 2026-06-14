"use client";

import React from 'react';

export default function PremiumGlowButton({ text = "Premium Glow" }: { text?: string }) {
  return (
    <button className="group relative rounded-full px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105">
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-70 blur transition duration-300 group-hover:opacity-100" />
      <div className="relative rounded-full border border-white/10 bg-zinc-950 px-6 py-3">
        {text}
      </div>
    </button>
  );
}
