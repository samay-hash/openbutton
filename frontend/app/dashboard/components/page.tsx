/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { useRouter } from "next/navigation"








import { toast } from "sonner"
import { useGeoPricing } from "@/hooks/useGeoPricing"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

import dynamic from 'next/dynamic';

const AnimatedPremiumButton = dynamic(() => import('@/components/landing/animated-premium-button').then(mod => mod.AnimatedPremiumButton), { ssr: false });
const DigitalHoverButton = dynamic(() => import('@/components/buttons/digital-hover-button'));
const AestheticGlossButton = dynamic(() => import('@/components/buttons/aesthetic-gloss-button'));
const NeoSlideButton = dynamic(() => import('@/components/buttons/neo-slide-button'));
const HapticPressButton = dynamic(() => import('@/components/buttons/haptic-press-button'));
const CyberRockerToggle = dynamic(() => import('@/components/buttons/cyber-rocker-toggle'));
const LiquidMetalButton = dynamic(() => import('@/components/buttons/liquid-metal-button'), { ssr: false });
const AsciiGlitchRipple = dynamic(() => import('@/components/motion/ascii-glitch-ripple'), { ssr: false });


const COMPONENT_DETAILS: Record<string, { code: string, filename: string, deps: string, install: string }> = {
  'ascii-glitch': {
    filename: 'AsciiGlitchRipple.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\";",
      "",
      "import React, { useEffect, useRef } from \"react\";",
      "import { cn } from \"@/lib/utils\";",
      "",
      "// Constants for wave animation behavior",
      "const WAVE_THRESH = 3;",
      "const CHAR_MULT = 3;",
      "const ANIM_STEP = 40;",
      "const WAVE_BUF = 5;",
      "",
      "export interface AsciiGlitchRippleProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {",
      "  /**",
      "   * The text to display and animate.",
      "   */",
      "  children: string;",
      "  /**",
      "   * The HTML element or component to render as.",
      "   * @default \"a\"",
      "   */",
      "  as?: any;",
      "  /**",
      "   * Additional CSS classes.",
      "   */",
      "  className?: string;",
      "  /**",
      "   * Duration of each ripple wave in milliseconds.",
      "   * @default 1000",
      "   */",
      "  dur?: number;",
      "  /**",
      "   * Character set to scramble through during the ripple wave.",
      "   * @default '.,·-─~+:;=*π\"\"┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*'",
      "   */",
      "  chars?: string;",
      "  /**",
      "   * Whether to preserve space characters or scramble them too.",
      "   * @default true",
      "   */",
      "  preserveSpaces?: boolean;",
      "  /**",
      "   * The spread of the ripple wave. Larger numbers mean wider waves.",
      "   * @default 1.0",
      "   */",
      "  spread?: number;",
      "  [key: string]: any;",
      "}",
      "",
      "export function AsciiGlitchRipple({",
      "  children,",
      "  as = \"a\",",
      "  className,",
      "  dur = 1000,",
      "  chars = '.,·-─~+:;=*π\"\"┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*',",
      "  preserveSpaces = true,",
      "  spread = 1.0,",
      "  ...props",
      "}: AsciiGlitchRippleProps) {",
      "  const Component = as;",
      "  const elRef = useRef<any>(null);",
      "",
      "  // Use a mutable ref to store animation state, preventing unnecessary React renders",
      "  const stateRef = useRef({",
      "    origTxt: children,",
      "    origChars: children.split(\"\"),",
      "    isAnim: false,",
      "    cursorPos: 0,",
      "    waves: [] as Array<{ startPos: number; startTime: number; id: number }>,",
      "    animId: null as number | null,",
      "    isHover: false,",
      "    origW: null as number | null,",
      "    dur,",
      "    chars,",
      "    preserveSpaces,",
      "    spread,",
      "  });",
      "",
      "  // Keep internal mutable state updated when props change",
      "  useEffect(() => {",
      "    stateRef.current.origTxt = children;",
      "    stateRef.current.origChars = children.split(\"\");",
      "    stateRef.current.dur = dur;",
      "    stateRef.current.chars = chars;",
      "    stateRef.current.preserveSpaces = preserveSpaces;",
      "    stateRef.current.spread = spread;",
      "",
      "    // Reset layout widths if text changes dynamically",
      "    if (stateRef.current.origW !== null && elRef.current) {",
      "      elRef.current.style.width = \"\";",
      "      stateRef.current.origW = null;",
      "    }",
      "",
      "    if (!stateRef.current.isAnim && elRef.current) {",
      "      elRef.current.textContent = children;",
      "    }",
      "  }, [children, dur, chars, preserveSpaces, spread]);",
      "",
      "  useEffect(() => {",
      "    const el = elRef.current;",
      "    if (!el) return;",
      "",
      "    // Initialize content",
      "    el.textContent = children;",
      "",
      "    const updateCursorPos = (e: MouseEvent) => {",
      "      const rect = el.getBoundingClientRect();",
      "      const x = e.clientX - rect.left;",
      "      const len = stateRef.current.origTxt.length;",
      "      const pos = Math.round((x / rect.width) * len);",
      "      stateRef.current.cursorPos = Math.max(0, Math.min(pos, len - 1));",
      "    };",
      "",
      "    const stop = () => {",
      "      el.textContent = stateRef.current.origTxt;",
      "      el.classList.remove(\"as\");",
      "",
      "      // Restore natural width layout",
      "      if (stateRef.current.origW !== null) {",
      "        el.style.width = \"\";",
      "        stateRef.current.origW = null;",
      "      }",
      "      stateRef.current.isAnim = false;",
      "      if (stateRef.current.animId) {",
      "        cancelAnimationFrame(stateRef.current.animId);",
      "        stateRef.current.animId = null;",
      "      }",
      "    };",
      "",
      "    const start = () => {",
      "      if (stateRef.current.isAnim) return;",
      "",
      "      // Lock current width to prevent layout shifts during ASCII scrambling",
      "      if (stateRef.current.origW === null) {",
      "        stateRef.current.origW = el.getBoundingClientRect().width;",
      "        el.style.width = `${stateRef.current.origW}px`;",
      "      }",
      "",
      "      stateRef.current.isAnim = true;",
      "      el.classList.add(\"as\");",
      "",
      "      const animate = () => {",
      "        const t = Date.now();",
      "",
      "        // Evict finished waves",
      "        stateRef.current.waves = stateRef.current.waves.filter(",
      "          (w) => t - w.startTime < stateRef.current.dur",
      "        );",
      "",
      "        if (stateRef.current.waves.length === 0) {",
      "          stop();",
      "          return;",
      "        }",
      "",
      "        // Apply visual scramble",
      "        el.textContent = genScrambledTxt(t);",
      "        stateRef.current.animId = requestAnimationFrame(animate);",
      "      };",
      "",
      "      stateRef.current.animId = requestAnimationFrame(animate);",
      "    };",
      "",
      "    const startWave = () => {",
      "      stateRef.current.waves.push({",
      "        startPos: stateRef.current.cursorPos,",
      "        startTime: Date.now(),",
      "        id: Math.random(),",
      "      });",
      "",
      "      if (!stateRef.current.isAnim) start();",
      "    };",
      "",
      "    const calcWaveEffect = (charIdx: number, t: number) => {",
      "      let shouldAnim = false;",
      "      let resultChar = stateRef.current.origChars[charIdx];",
      "",
      "      for (const w of stateRef.current.waves) {",
      "        const age = t - w.startTime;",
      "        const prog = Math.min(age / stateRef.current.dur, 1);",
      "        const dist = Math.abs(charIdx - w.startPos);",
      "        const maxDist = Math.max(w.startPos, stateRef.current.origChars.length - w.startPos - 1);",
      "        const rad = (prog * (maxDist + WAVE_BUF)) / stateRef.current.spread;",
      "",
      "        if (dist <= rad) {",
      "          shouldAnim = true;",
      "          const intens = Math.max(0, rad - dist);",
      "",
      "          // Wave distortion characters",
      "          if (intens <= WAVE_THRESH && intens > 0) {",
      "            const index =",
      "              (dist * CHAR_MULT + Math.floor(age / ANIM_STEP)) % stateRef.current.chars.length;",
      "            resultChar = stateRef.current.chars[index];",
      "          }",
      "        }",
      "      }",
      "",
      "      return { shouldAnim, char: resultChar };",
      "    };",
      "",
      "    const genScrambledTxt = (t: number) =>",
      "      stateRef.current.origChars",
      "        .map((char, i) => {",
      "          if (stateRef.current.preserveSpaces && char === \" \") return \" \";",
      "          const res = calcWaveEffect(i, t);",
      "          return res.shouldAnim ? res.char : char;",
      "        })",
      "        .join(\"\");",
      "",
      "    const handleEnter = (e: MouseEvent) => {",
      "      stateRef.current.isHover = true;",
      "      updateCursorPos(e);",
      "      startWave();",
      "    };",
      "",
      "    const handleMove = (e: MouseEvent) => {",
      "      if (!stateRef.current.isHover) return;",
      "      const old = stateRef.current.cursorPos;",
      "      updateCursorPos(e);",
      "      if (stateRef.current.cursorPos !== old) startWave();",
      "    };",
      "",
      "    const handleLeave = () => {",
      "      stateRef.current.isHover = false;",
      "    };",
      "",
      "    el.addEventListener(\"mouseenter\", handleEnter);",
      "    el.addEventListener(\"mousemove\", handleMove);",
      "    el.addEventListener(\"mouseleave\", handleLeave);",
      "",
      "    return () => {",
      "      el.removeEventListener(\"mouseenter\", handleEnter);",
      "      el.removeEventListener(\"mousemove\", handleMove);",
      "      el.removeEventListener(\"mouseleave\", handleLeave);",
      "      if (stateRef.current.animId) {",
      "        cancelAnimationFrame(stateRef.current.animId);",
      "      }",
      "    };",
      "  }, [children]);",
      "",
      "  return (",
      "    <Component",
      "      ref={elRef}",
      "      className={cn(",
      "        \"cursor-pointer select-none relative inline-block transition-colors duration-200\",",
      "        className",
      "      )}",
      "      {...props}",
      "    />",
      "  );",
      "}",
      "",
      "export default AsciiGlitchRipple;",
      ""
    ].join('\n')
  },
  'cyber-rocker': {
    filename: 'CyberRockerToggle.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\"",
      "",
      "import React, { useState } from \"react\"",
      "import { cn } from \"@/lib/utils\"",
      "",
      "interface CyberRockerToggleProps {",
      "  defaultOn?: boolean",
      "  onChange?: (val: boolean) => void",
      "  className?: string",
      "}",
      "",
      "export default function CyberRockerToggle({",
      "  defaultOn = true,",
      "  onChange,",
      "  className,",
      "}: CyberRockerToggleProps) {",
      "  const [isOn, setIsOn] = useState(defaultOn)",
      "",
      "  const toggle = () => {",
      "    const next = !isOn",
      "    setIsOn(next)",
      "    onChange?.(next)",
      "  }",
      "",
      "  return (",
      "    <div",
      "      className={cn(",
      "        \"relative inline-flex items-center justify-center p-[6px] rounded-xl select-none transition-colors\",",
      "        // Light mode outer",
      "        \"bg-zinc-200/80 shadow-[inset_0_2px_8px_rgba(0,0,0,0.1),0_1px_0_rgba(255,255,255,1)]\",",
      "        // Dark mode outer",
      "        \"dark:bg-[#111113] dark:shadow-[inset_0_4px_12px_rgba(0,0,0,1),inset_0_8px_24px_rgba(0,0,0,0.8),0_1px_1px_rgba(255,255,255,0.05)]\",",
      "        className",
      "      )}",
      "    >",
      "      {/* Green floor glow bleeding out when ON */}",
      "      <div",
      "        className={cn(",
      "          \"absolute bottom-0 left-4 h-4 w-16 rounded-full blur-[12px] transition-opacity duration-500\",",
      "          \"bg-emerald-400 dark:bg-[#84cc16]\",",
      "          isOn ? \"opacity-60 dark:opacity-40\" : \"opacity-0\"",
      "        )}",
      "      />",
      "",
      "      <button",
      "        type=\"button\"",
      "        onClick={toggle}",
      "        className=\"relative flex h-[52px] w-[128px] overflow-hidden rounded-[6px] outline-none\"",
      "      >",
      "        {/* Left Side (ON) */}",
      "        <div",
      "          className={cn(",
      "            \"relative flex flex-1 items-center justify-center font-bold tracking-wide text-[14px] transition-all duration-300\",",
      "            isOn",
      "              ? [",
      "                  \"z-0\",",
      "                  \"bg-zinc-200/50 shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)] text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]\",",
      "                  \"dark:bg-gradient-to-b dark:from-[#050505] dark:to-[#111111] dark:shadow-[inset_0_6px_12px_rgba(0,0,0,1)] dark:text-[#bef264] dark:drop-shadow-[0_0_12px_rgba(190,242,100,0.8)]\"",
      "                ]",
      "              : [",
      "                  \"z-10\",",
      "                  \"bg-gradient-to-b from-white to-zinc-100 shadow-[4px_0_12px_rgba(0,0,0,0.1)] text-zinc-400\",",
      "                  \"dark:from-[#2a2a2e] dark:to-[#18181b] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),4px_0_12px_rgba(0,0,0,1)] dark:text-[#111111] dark:drop-shadow-[0_1px_0_rgba(255,255,255,0.1)]\"",
      "                ]",
      "          )}",
      "        >",
      "          {/* Inner green glow when ON */}",
      "          {isOn && (",
      "            <div className=\"absolute inset-0 bg-emerald-400 dark:bg-[#bef264] opacity-[0.05] dark:opacity-10 blur-md\" />",
      "          )}",
      "",
      "          <span>ON</span>",
      "",
      "          {/* Highlights when raised (OFF state) */}",
      "          {!isOn && (",
      "            <>",
      "              <div className=\"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-black/5 dark:via-white/20 to-transparent\" />",
      "              <div className=\"absolute inset-y-0 left-0 w-[1px] bg-black/5 dark:bg-white/5\" />",
      "              <div className=\"absolute inset-y-0 right-0 w-[1px] bg-white/50 dark:bg-white/10\" />",
      "            </>",
      "          )}",
      "        </div>",
      "",
      "        {/* Right Side (OFF) */}",
      "        <div",
      "          className={cn(",
      "            \"relative flex flex-1 items-center justify-center font-bold tracking-wide text-[14px] transition-all duration-300\",",
      "            !isOn",
      "              ? [",
      "                  \"z-0\",",
      "                  \"bg-zinc-200/50 shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)] text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]\",",
      "                  \"dark:bg-gradient-to-b dark:from-[#050505] dark:to-[#111111] dark:shadow-[inset_0_6px_12px_rgba(0,0,0,1)] dark:text-[#ef4444] dark:drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]\"",
      "                ]",
      "              : [",
      "                  \"z-10\",",
      "                  \"bg-gradient-to-b from-white to-zinc-100 shadow-[-4px_0_12px_rgba(0,0,0,0.1)] text-zinc-400\",",
      "                  \"dark:from-[#2a2a2e] dark:to-[#18181b] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),-4px_0_12px_rgba(0,0,0,1)] dark:text-[#111111] dark:drop-shadow-[0_1px_0_rgba(255,255,255,0.1)]\"",
      "                ]",
      "          )}",
      "        >",
      "          {/* Inner red glow when OFF */}",
      "          {!isOn && (",
      "            <div className=\"absolute inset-0 bg-red-500 dark:bg-[#ef4444] opacity-[0.05] dark:opacity-10 blur-md\" />",
      "          )}",
      "",
      "          <span>OFF</span>",
      "",
      "          {/* Highlights when raised (ON state) */}",
      "          {isOn && (",
      "            <>",
      "              <div className=\"absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-black/5 dark:via-white/20 to-transparent\" />",
      "              <div className=\"absolute inset-y-0 right-0 w-[1px] bg-black/5 dark:bg-white/5\" />",
      "              <div className=\"absolute inset-y-0 left-0 w-[1px] bg-white/50 dark:bg-white/10\" />",
      "            </>",
      "          )}",
      "        </div>",
      "      </button>",
      "    </div>",
      "  )",
      "}",
      ""
    ].join('\n')
  },
  'haptic-press': {
    filename: 'HapticPressButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\"",
      "",
      "import React, { useState, useRef } from \"react\"",
      "import { cn } from \"@/lib/utils\"",
      "",
      "interface HapticPressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {",
      "  children?: React.ReactNode",
      "  variant?: \"default\" | \"danger\" | \"success\"",
      "}",
      "",
      "export default function HapticPressButton({",
      "  children = \"Press Me\",",
      "  variant = \"default\",",
      "  className,",
      "  onClick,",
      "  ...props",
      "}: HapticPressButtonProps) {",
      "  const [isPressed, setIsPressed] = useState(false)",
      "  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null)",
      "  const buttonRef = useRef<HTMLButtonElement>(null)",
      "  const idRef = useRef(0)",
      "",
      "  const variantStyles = {",
      "    default: {",
      "      bg: \"from-zinc-100 via-zinc-50 to-white dark:from-zinc-800 dark:via-zinc-850 dark:to-zinc-900\",",
      "      shadow: \"shadow-[0_6px_0_0_#a1a1aa,0_6px_16px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_6px_0_0_#27272a,0_6px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)]\",",
      "      pressedShadow: \"shadow-[0_2px_0_0_#a1a1aa,0_2px_8px_rgba(0,0,0,0.08),inset_0_1px_4px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_0_0_#27272a,0_2px_8px_rgba(0,0,0,0.3),inset_0_2px_6px_rgba(0,0,0,0.2)]\",",
      "      text: \"text-zinc-700 dark:text-zinc-200\",",
      "      ring: \"ring-zinc-300/50 dark:ring-zinc-600/30\",",
      "      rippleColor: \"bg-zinc-400/20 dark:bg-white/10\",",
      "      glow: \"\",",
      "    },",
      "    danger: {",
      "      bg: \"from-red-400 via-red-500 to-red-600 dark:from-red-500 dark:via-red-600 dark:to-red-700\",",
      "      shadow: \"shadow-[0_6px_0_0_#b91c1c,0_6px_16px_rgba(220,38,38,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] dark:shadow-[0_6px_0_0_#7f1d1d,0_6px_16px_rgba(220,38,38,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]\",",
      "      pressedShadow: \"shadow-[0_2px_0_0_#b91c1c,0_2px_8px_rgba(220,38,38,0.15),inset_0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[0_2px_0_0_#7f1d1d,0_2px_8px_rgba(220,38,38,0.2),inset_0_2px_6px_rgba(0,0,0,0.2)]\",",
      "      text: \"text-white\",",
      "      ring: \"ring-red-400/30\",",
      "      rippleColor: \"bg-white/20\",",
      "      glow: \"hover:shadow-[0_6px_0_0_#b91c1c,0_6px_24px_rgba(220,38,38,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]\",",
      "    },",
      "    success: {",
      "      bg: \"from-emerald-400 via-emerald-500 to-emerald-600 dark:from-emerald-500 dark:via-emerald-600 dark:to-emerald-700\",",
      "      shadow: \"shadow-[0_6px_0_0_#047857,0_6px_16px_rgba(16,185,129,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] dark:shadow-[0_6px_0_0_#064e3b,0_6px_16px_rgba(16,185,129,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]\",",
      "      pressedShadow: \"shadow-[0_2px_0_0_#047857,0_2px_8px_rgba(16,185,129,0.15),inset_0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[0_2px_0_0_#064e3b,0_2px_8px_rgba(16,185,129,0.2),inset_0_2px_6px_rgba(0,0,0,0.2)]\",",
      "      text: \"text-white\",",
      "      ring: \"ring-emerald-400/30\",",
      "      rippleColor: \"bg-white/20\",",
      "      glow: \"hover:shadow-[0_6px_0_0_#047857,0_6px_24px_rgba(16,185,129,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]\",",
      "    },",
      "  }",
      "",
      "  const v = variantStyles[variant]",
      "",
      "  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {",
      "    setIsPressed(true)",
      "    const rect = buttonRef.current?.getBoundingClientRect()",
      "    if (rect) {",
      "      idRef.current += 1",
      "      setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, id: idRef.current })",
      "    }",
      "  }",
      "",
      "  const handlePointerUp = (e: React.MouseEvent<HTMLButtonElement>) => {",
      "    setIsPressed(false)",
      "    onClick?.(e)",
      "  }",
      "",
      "  return (",
      "    <button",
      "      ref={buttonRef}",
      "      type=\"button\"",
      "      onPointerDown={handlePointerDown}",
      "      onPointerUp={handlePointerUp}",
      "      onPointerLeave={() => setIsPressed(false)}",
      "      className={cn(",
      "        \"relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl px-8 py-3.5 font-semibold text-[15px] tracking-[-0.01em] outline-none select-none\",",
      "        \"bg-gradient-to-b\",",
      "        v.bg,",
      "        v.text,",
      "        \"ring-1\",",
      "        v.ring,",
      "        \"transition-all duration-150 ease-[cubic-bezier(0.2,1,0.2,1)]\",",
      "        isPressed",
      "          ? `translate-y-[4px] ${v.pressedShadow}`",
      "          : `translate-y-0 ${v.shadow} ${v.glow}`,",
      "        \"active:duration-75\",",
      "        className",
      "      )}",
      "      {...props}",
      "    >",
      "      {/* Top shine */}",
      "      <div className=\"pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/60 dark:via-white/15 to-transparent\" />",
      "",
      "      {/* Inner glow on top */}",
      "      <div className=\"pointer-events-none absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-white/30 dark:from-white/[0.06] to-transparent rounded-t-2xl\" />",
      "",
      "      {/* Ripple */}",
      "      {ripple && (",
      "        <span",
      "          key={ripple.id}",
      "          className={cn(\"absolute rounded-full scale-0 animate-[ripple_600ms_ease-out_forwards]\", v.rippleColor)}",
      "          style={{",
      "            left: ripple.x - 50,",
      "            top: ripple.y - 50,",
      "            width: 100,",
      "            height: 100,",
      "          }}",
      "        />",
      "      )}",
      "",
      "      {/* Content */}",
      "      <span className=\"relative z-10 flex items-center gap-2\">{children}</span>",
      "    </button>",
      "  )",
      "}",
      ""
    ].join('\n')
  },
  'neo-slide': {
    filename: 'NeoSlideButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\"",
      "",
      "import React, { useState, useRef, useCallback } from \"react\"",
      "import { cn } from \"@/lib/utils\"",
      "",
      "interface NeoSlideButtonProps {",
      "  onSlideComplete?: () => void",
      "  label?: string",
      "  className?: string",
      "}",
      "",
      "export default function NeoSlideButton({",
      "  onSlideComplete,",
      "  label = \"Slide to confirm\",",
      "  className,",
      "}: NeoSlideButtonProps) {",
      "  const containerRef = useRef<HTMLDivElement>(null)",
      "  const [dragging, setDragging] = useState(false)",
      "  const [offsetX, setOffsetX] = useState(0)",
      "  const [completed, setCompleted] = useState(false)",
      "  const startXRef = useRef(0)",
      "  const maxRef = useRef(0)",
      "",
      "  const thumbWidth = 72",
      "",
      "  const getMax = useCallback(() => {",
      "    if (!containerRef.current) return 0",
      "    return containerRef.current.offsetWidth - thumbWidth - 8",
      "  }, [])",
      "",
      "  const handlePointerDown = (e: React.PointerEvent) => {",
      "    if (completed) return",
      "    e.preventDefault()",
      "    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)",
      "    startXRef.current = e.clientX - offsetX",
      "    maxRef.current = getMax()",
      "    setDragging(true)",
      "  }",
      "",
      "  const handlePointerMove = (e: React.PointerEvent) => {",
      "    if (!dragging) return",
      "    const raw = e.clientX - startXRef.current",
      "    const clamped = Math.max(0, Math.min(raw, maxRef.current))",
      "    setOffsetX(clamped)",
      "  }",
      "",
      "  const handlePointerUp = () => {",
      "    if (!dragging) return",
      "    setDragging(false)",
      "    if (offsetX >= maxRef.current * 0.85) {",
      "      setOffsetX(maxRef.current)",
      "      setCompleted(true)",
      "      onSlideComplete?.()",
      "    } else {",
      "      setOffsetX(0)",
      "    }",
      "  }",
      "",
      "  const reset = () => {",
      "    setCompleted(false)",
      "    setOffsetX(0)",
      "  }",
      "",
      "  return (",
      "    <div",
      "      ref={containerRef}",
      "      onClick={completed ? reset : undefined}",
      "      className={cn(",
      "        \"relative flex h-[72px] w-[220px] items-center rounded-full p-1 select-none\",",
      "        // Light mode",
      "        \"bg-gradient-to-b from-zinc-200 to-zinc-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]\",",
      "        // Dark mode",
      "        \"dark:from-[#1a1a1e] dark:to-[#111114] dark:shadow-[inset_0_2px_4px_rgba(255,255,255,0.03),inset_0_-2px_6px_rgba(0,0,0,0.4),0_8px_32px_rgba(0,0,0,0.6),0_2px_4px_rgba(0,0,0,0.3)]\",",
      "        className",
      "      )}",
      "    >",
      "      {/* Glossy sheen on outer pill */}",
      "      <div className=\"pointer-events-none absolute inset-x-4 top-[2px] h-[40%] rounded-full bg-gradient-to-b from-white/10 dark:from-white/[0.06] to-transparent\" />",
      "",
      "      {/* Label text */}",
      "      <span",
      "        className={cn(",
      "          \"absolute inset-0 flex items-center justify-center text-[13px] font-medium tracking-wide transition-opacity duration-300\",",
      "          \"text-zinc-500 dark:text-zinc-500\",",
      "          offsetX > 20 ? \"opacity-0\" : \"opacity-60\"",
      "        )}",
      "      >",
      "        {completed ? \"✓ Done\" : label}",
      "      </span>",
      "",
      "      {/* Sliding thumb */}",
      "      <div",
      "        onPointerDown={handlePointerDown}",
      "        onPointerMove={handlePointerMove}",
      "        onPointerUp={handlePointerUp}",
      "        style={{",
      "          transform: `translateX(${offsetX}px)`,",
      "          transition: dragging ? \"none\" : \"transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)\",",
      "        }}",
      "        className={cn(",
      "          \"relative z-10 flex h-[64px] w-[72px] cursor-grab items-center justify-center rounded-full touch-none active:cursor-grabbing\",",
      "          // Light mode thumb",
      "          \"bg-gradient-to-b from-zinc-100 to-zinc-200 shadow-[0_2px_8px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.08)]\",",
      "          // Dark mode thumb",
      "          \"dark:from-[#222228] dark:to-[#18181c] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5),0_1px_2px_rgba(0,0,0,0.3)]\",",
      "          // Prismatic border",
      "          \"ring-1 ring-zinc-300/50 dark:ring-white/[0.08]\"",
      "        )}",
      "      >",
      "        {/* Prismatic rainbow edge glow */}",
      "        <div className=\"pointer-events-none absolute -inset-[1px] rounded-full opacity-60 dark:opacity-40\"",
      "          style={{",
      "            background: \"conic-gradient(from 180deg, transparent 0%, #ff6b3520 15%, #3b82f620 30%, transparent 45%, transparent 55%, #8b5cf620 70%, #f59e0b20 85%, transparent 100%)\",",
      "          }}",
      "        />",
      "",
      "        {/* Inner highlight ring */}",
      "        <div className=\"pointer-events-none absolute inset-[1px] rounded-full ring-1 ring-inset ring-white/20 dark:ring-white/[0.06]\" />",
      "",
      "        {/* Glossy sheen on thumb */}",
      "        <div className=\"pointer-events-none absolute inset-x-2 top-[2px] h-[45%] rounded-full bg-gradient-to-b from-white/30 dark:from-white/[0.08] to-transparent\" />",
      "",
      "        {/* Arrow icon */}",
      "        <svg",
      "          viewBox=\"0 0 24 24\"",
      "          fill=\"none\"",
      "          stroke=\"currentColor\"",
      "          strokeWidth={2}",
      "          strokeLinecap=\"round\"",
      "          strokeLinejoin=\"round\"",
      "          className={cn(",
      "            \"size-5 transition-all duration-300\",",
      "            \"text-zinc-500 dark:text-zinc-400\",",
      "            completed && \"rotate-90 text-emerald-500 dark:text-emerald-400\"",
      "          )}",
      "        >",
      "          <path d=\"M5 12h14\" />",
      "          <path d=\"m12 5 7 7-7 7\" />",
      "        </svg>",
      "      </div>",
      "    </div>",
      "  )",
      "}",
      ""
    ].join('\n')
  },
  'aesthetic-gloss': {
    filename: 'GlassToggleButton.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\"",
      "",
      "import React, { useState, useRef } from \"react\"",
      "import { cn } from \"@/lib/utils\"",
      "",
      "interface GlassToggleProps {",
      "  options?: [string, string]",
      "  defaultActive?: 0 | 1",
      "  onChange?: (index: number, label: string) => void",
      "  className?: string",
      "}",
      "",
      "export default function GlassToggleButton({",
      "  options = [\"Inbox\", \"Draft\"],",
      "  defaultActive = 0,",
      "  onChange,",
      "  className,",
      "}: GlassToggleProps) {",
      "  const [active, setActive] = useState(defaultActive)",
      "  const containerRef = useRef<HTMLDivElement>(null)",
      "  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })",
      "  const [hovering, setHovering] = useState(false)",
      "",
      "  const handleClick = (index: 0 | 1) => {",
      "    setActive(index)",
      "    onChange?.(index, options[index])",
      "  }",
      "",
      "  const handleMouseMove = (e: React.MouseEvent) => {",
      "    if (!containerRef.current) return",
      "    const rect = containerRef.current.getBoundingClientRect()",
      "    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })",
      "  }",
      "",
      "  return (",
      "    <div",
      "      ref={containerRef}",
      "      onMouseMove={handleMouseMove}",
      "      onMouseEnter={() => setHovering(true)}",
      "      onMouseLeave={() => setHovering(false)}",
      "      className={cn(",
      "        \"relative inline-flex h-14 items-center rounded-full p-1 cursor-pointer select-none\",",
      "        \"bg-black/[0.06] dark:bg-white/[0.08] backdrop-blur-xl\",",
      "        \"border border-black/[0.08] dark:border-white/[0.12]\",",
      "        \"shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-1px_2px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.08)]\",",
      "        \"dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_2px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.3)]\",",
      "        className",
      "      )}",
      "    >",
      "      {/* Cursor-following specular highlight */}",
      "      <div",
      "        className=\"pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500\"",
      "        style={{",
      "          opacity: hovering ? 0.6 : 0,",
      "          background: `radial-gradient(120px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.15), transparent 70%)`,",
      "        }}",
      "      />",
      "",
      "      {/* Top edge highlight */}",
      "      <div className=\"pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/40 dark:via-white/20 to-transparent\" />",
      "",
      "      {options.map((label, i) => {",
      "        const isActive = active === i",
      "        return (",
      "          <button",
      "            key={label}",
      "            type=\"button\"",
      "            onClick={() => handleClick(i as 0 | 1)}",
      "            className={cn(",
      "              \"relative z-10 flex h-full min-w-[120px] items-center justify-center rounded-full px-8 text-[15px] font-medium tracking-[-0.01em] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]\",",
      "              isActive",
      "                ? \"bg-white dark:bg-black/40 text-black dark:text-white shadow-[0_1px_3px_rgba(0,0,0,0.1),0_2px_8px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.4),inset_0_-1px_2px_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.2)]\"",
      "                : \"bg-transparent text-black/40 dark:text-white/50 hover:text-black/60 dark:hover:text-white/70\"",
      "            )}",
      "          >",
      "            {label}",
      "          </button>",
      "        )",
      "      })}",
      "    </div>",
      "  )",
      "}",
      ""
    ].join('\n')
  },
  'liquid-metal': {
    filename: 'LiquidMetalButton.tsx',
    deps: '@paper-design/shaders-react · lucide-react · clsx · tailwind-merge',
    install: 'npm i @paper-design/shaders-react lucide-react clsx tailwind-merge',
    code: [
      "\"use client\";",
      "",
      "import React, { memo, forwardRef } from \"react\";",
      "import { LiquidMetal as LiquidMetalShader } from \"@paper-design/shaders-react\";",
      "import { cn } from \"@/lib/utils\";",
      "",
      "// ============================================================================",
      "// LiquidMetal - Base shader wrapper component",
      "// ============================================================================",
      "",
      "export interface LiquidMetalProps {",
      "    /** Base background color of the liquid metal */",
      "    colorBack?: string;",
      "    /** Tint/highlight color for the chrome effect */",
      "    colorTint?: string;",
      "    /** Animation speed (0.1 - 2.0 recommended) */",
      "    speed?: number;",
      "    /** Pattern complexity/repetition (1 - 10) */",
      "    repetition?: number;",
      "    /** Wave distortion amount (0 - 1) */",
      "    distortion?: number;",
      "    /** Texture scale */",
      "    scale?: number;",
      "    /** Additional CSS classes */",
      "    className?: string;",
      "    /** Inline styles */",
      "    style?: React.CSSProperties;",
      "}",
      "",
      "export const LiquidMetal = memo(function LiquidMetal({",
      "    colorBack = \"#aaaaac\",",
      "    colorTint = \"#ffffff\",",
      "    speed = 0.5,",
      "    repetition = 4,",
      "    distortion = 0.1,",
      "    scale = 1,",
      "    className,",
      "    style,",
      "}: LiquidMetalProps) {",
      "    return (",
      "        <div",
      "            className={cn(\"absolute inset-0 z-0 overflow-hidden\", className)}",
      "            style={style}",
      "        >",
      "            <LiquidMetalShader",
      "                colorBack={colorBack}",
      "                colorTint={colorTint}",
      "                speed={speed}",
      "                repetition={repetition}",
      "                distortion={distortion}",
      "                softness={0}",
      "                shiftRed={0.3}",
      "                shiftBlue={-0.3}",
      "                angle={45}",
      "                shape=\"none\"",
      "                scale={scale}",
      "                fit=\"cover\"",
      "                style={{ width: \"100%\", height: \"100%\" }}",
      "            />",
      "        </div>",
      "    );",
      "});",
      "",
      "LiquidMetal.displayName = \"LiquidMetal\";",
      "",
      "// ============================================================================",
      "// LiquidMetalButton - Premium button with liquid metal border effect",
      "// ============================================================================",
      "",
      "export interface LiquidMetalButtonProps",
      "    extends React.ButtonHTMLAttributes<HTMLButtonElement> {",
      "    /** Button content */",
      "    children: React.ReactNode;",
      "    /** Optional icon displayed on the left */",
      "    icon?: React.ReactNode;",
      "    /** Border width in pixels */",
      "    borderWidth?: number;",
      "    /** Configuration for the LiquidMetal shader */",
      "    metalConfig?: Omit<LiquidMetalProps, \"className\" | \"style\">;",
      "    /** Size variant */",
      "    size?: \"sm\" | \"md\" | \"lg\";",
      "}",
      "",
      "export const LiquidMetalButton = forwardRef<",
      "    HTMLButtonElement,",
      "    LiquidMetalButtonProps",
      ">(",
      "    (",
      "        {",
      "            children,",
      "            icon,",
      "            borderWidth = 4,",
      "            metalConfig,",
      "            size = \"md\",",
      "            className,",
      "            disabled,",
      "            ...props",
      "        },",
      "        ref",
      "    ) => {",
      "        const sizeStyles = {",
      "            sm: `py-2 ${icon ? 'pl-2 pr-6' : 'px-6'} gap-3 text-sm`,",
      "            md: `py-3 ${icon ? 'pl-3 pr-8' : 'px-8'} gap-4 text-base`,",
      "            lg: `py-4 ${icon ? 'pl-4 pr-10' : 'px-10'} gap-6 text-lg`,",
      "        };",
      "",
      "        const iconSizes = {",
      "            sm: \"w-8 h-8\",",
      "            md: \"w-10 h-10\",",
      "            lg: \"w-12 h-12\",",
      "        };",
      "",
      "        return (",
      "            <button",
      "                ref={ref}",
      "                disabled={disabled}",
      "                className={cn(",
      "                    \"relative group cursor-pointer border-none bg-transparent p-0 outline-none transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none\",",
      "                    className",
      "                )}",
      "                {...props}",
      "            >",
      "                <div",
      "                    className=\"relative rounded-full overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] flex items-center justify-center\"",
      "                    style={{ padding: borderWidth }}",
      "                >",
      "                    {/* Liquid Metal Border Layer */}",
      "                    <LiquidMetal",
      "                        colorBack={metalConfig?.colorBack ?? \"#888888\"}",
      "                        colorTint={metalConfig?.colorTint ?? \"#ffffff\"}",
      "                        speed={metalConfig?.speed ?? 0.4}",
      "                        repetition={metalConfig?.repetition ?? 4}",
      "                        distortion={metalConfig?.distortion ?? 0.15}",
      "                        scale={metalConfig?.scale ?? 1}",
      "                        className=\"absolute inset-0 z-0 rounded-full\"",
      "                    />",
      "",
      "                    {/* Inner Button Body */}",
      "                    <div",
      "                        className={cn(",
      "                            \"relative z-10 rounded-full flex items-center justify-center\",",
      "                            \"bg-white dark:bg-black\",",
      "                            \"transition-colors duration-200\",",
      "                            \"group-hover:bg-neutral-50 dark:group-hover:bg-neutral-900\",",
      "                            sizeStyles[size]",
      "                        )}",
      "                    >",
      "                        {icon && (",
      "                            <div",
      "                                className={cn(",
      "                                    \"rounded-full flex items-center justify-center\",",
      "                                    \"bg-neutral-100 dark:bg-neutral-800\",",
      "                                    \"shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]\",",
      "                                    iconSizes[size]",
      "                                )}",
      "                            >",
      "                                <span className=\"text-neutral-700 dark:text-neutral-300\">",
      "                                    {icon}",
      "                                </span>",
      "                            </div>",
      "                        )}",
      "                        <span className=\"font-medium tracking-tight text-neutral-900 dark:text-white\">",
      "                            {children}",
      "                        </span>",
      "                    </div>",
      "                </div>",
      "            </button>",
      "        );",
      "    }",
      ");",
      "",
      "LiquidMetalButton.displayName = \"LiquidMetalButton\";",
      "",
      "export default LiquidMetalButton;",
      ""
    ].join('\n')
  },
  'premium-glow': {
    filename: 'AnimatedPremiumButton.tsx',
    deps: 'lucide-react · next',
    install: 'npm i lucide-react',
    code: [
      "\"use client\"",
      "",
      "import React from \"react\"",
      "import Link from \"next/link\"",
      "import { Calendar } from \"lucide-react\"",
      "",
      "interface AnimatedPremiumButtonProps {",
      "  href: string",
      "  text: string",
      "  icon?: React.ReactNode",
      "  onClick?: (e: React.MouseEvent) => void",
      "}",
      "",
      "export function AnimatedPremiumButton({",
      "  href,",
      "  text,",
      "  icon = <Calendar className=\"size-4\" />,",
      "  onClick,",
      "}: AnimatedPremiumButtonProps) {",
      "  return (",
      "    <div className=\"group relative overflow-hidden rounded-[13px] bg-border/20 p-[1.5px] shadow-sm transition-all hover:shadow-md dark:bg-border/40\">",
      "      {/* Animated Glow Wrapper */}",
      "      <div",
      "        className=\"absolute inset-0 z-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100\"",
      "        style={{",
      "          maskImage:",
      "            \"radial-gradient(circle at 100% 0%, black 0%, transparent 45%), radial-gradient(circle at 0% 100%, black 0%, transparent 45%)\",",
      "          WebkitMaskImage:",
      "            \"radial-gradient(circle at 100% 0%, black 0%, transparent 45%), radial-gradient(circle at 0% 100%, black 0%, transparent 45%)\",",
      "        }}",
      "      >",
      "        <div className=\"absolute inset-[-1000%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#3b82f6_40%,transparent_80%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#ffffff_40%,transparent_80%)]\" />",
      "      </div>",
      "",
      "      {/* Inner Button Background */}",
      "      <div className=\"relative z-10 rounded-[11px] bg-background/95 backdrop-blur-sm transition-colors hover:bg-background/80\">",
      "        <Link",
      "          href={href}",
      "          onClick={onClick}",
      "          className=\"flex h-12 items-center justify-center gap-2 rounded-[11px] px-8 text-[15px] font-medium text-foreground\"",
      "        >",
      "          {/* Animated Icon Sliding Effect */}",
      "          <div className=\"relative flex h-4 w-4 items-center justify-center overflow-hidden\">",
      "            <div className=\"absolute transition-transform duration-500 ease-out group-hover:-translate-y-[150%]\">",
      "              {icon}",
      "            </div>",
      "            <div className=\"absolute translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0\">",
      "              {icon}",
      "            </div>",
      "          </div>",
      "          <span>{text}</span>",
      "        </Link>",
      "      </div>",
      "    </div>",
      "  )",
      "}"
    ].join('\n')
  },
  'digital-hover': {
    filename: 'DigitalHoverButton.tsx',
    deps: 'react',
    install: 'npm i react',
    code: [
      "\"use client\"",
      "",
      "import React, { useState, useRef, useEffect } from 'react';",
      "",
      "export default function DigitalHoverButton({ label = \"Digital Hover\" }: { label?: string }) {",
      "  const buttonRef = useRef<HTMLButtonElement>(null);",
      "  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });",
      "  const [isHovered, setIsHovered] = useState(false);",
      "  const [isPressed, setIsPressed] = useState(false);",
      "",
      "  useEffect(() => {",
      "    const handleMouseMove = (e: MouseEvent) => {",
      "      if (buttonRef.current && isHovered) {",
      "        const rect = buttonRef.current.getBoundingClientRect();",
      "        setMousePosition({",
      "          x: e.clientX - rect.left,",
      "          y: e.clientY - rect.top,",
      "        });",
      "      }",
      "    };",
      "",
      "    window.addEventListener('mousemove', handleMouseMove);",
      "    return () => window.removeEventListener('mousemove', handleMouseMove);",
      "  }, [isHovered]);",
      "",
      "  return (",
      "    <div className=\"relative group\">",
      "      {/* Outer ambient glow that expands on hover */}",
      "      <div ",
      "        className={`absolute -inset-1 bg-gradient-to-r from-zinc-200/80 via-slate-200/80 to-gray-200/80 dark:from-zinc-500/30 dark:via-slate-500/30 dark:to-gray-500/30 rounded-2xl blur-xl transition-all duration-1000 ease-out ${",
      "          isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-90'",
      "        }`}",
      "      />",
      "      ",
      "      <button",
      "        ref={buttonRef}",
      "        onMouseEnter={() => setIsHovered(true)}",
      "        onMouseLeave={() => {",
      "          setIsHovered(false);",
      "          setIsPressed(false);",
      "        }}",
      "        onMouseDown={() => setIsPressed(true)}",
      "        onMouseUp={() => setIsPressed(false)}",
      "        className={`relative flex items-center justify-center gap-2 px-6 py-3 rounded-xl overflow-hidden outline-none bg-white dark:bg-[#0a0a0f] border border-zinc-200 dark:border-white/5 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${",
      "          isPressed ",
      "            ? 'scale-[0.98] shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]' ",
      "            : 'shadow-[0_2px_10px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)] dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)]'",
      "        }`}",
      "      >",
      "        {/* Dynamic spotlight that follows cursor */}",
      "        <div ",
      "          className=\"absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay dark:mix-blend-screen\"",
      "          style={{",
      "            background: isHovered ",
      "              ? `radial-gradient(120px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(200,200,200,0.2), transparent 50%)` ",
      "              : 'transparent',",
      "          }}",
      "        />",
      "",
      "        {/* Soft gradient background layer */}",
      "        <div ",
      "          className={`absolute inset-0 bg-gradient-to-b from-black/[0.02] dark:from-white/[0.03] to-transparent pointer-events-none transition-opacity duration-500 ${",
      "            isHovered ? 'opacity-100' : 'opacity-50'",
      "          }`}",
      "        />",
      "",
      "        {/* Top edge highlight for 3D effect */}",
      "        <div className=\"absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/20 to-transparent mix-blend-overlay\" />",
      "        {/* Bottom edge glow */}",
      "        <div className={`absolute inset-x-6 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-zinc-400/40 dark:via-zinc-500/40 to-transparent blur-sm transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />",
      "        <div className={`absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-300/50 dark:via-zinc-400/50 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />",
      "",
      "        {/* Shine sweep effect */}",
      "        <div ",
      "          className=\"absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-black/5 dark:via-white/10 to-transparent skew-x-[25deg] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none\"",
      "          style={{",
      "            transform: isHovered ? 'translateX(300%)' : 'translateX(-200%)'",
      "          }}",
      "        />",
      "",
      "        {/* Content Container */}",
      "        <div className=\"relative z-10 flex items-center justify-center\">",
      "          <span className={`text-sm font-semibold tracking-wide transition-all duration-500 ${",
      "            isHovered ? 'text-black dark:text-white drop-shadow-[0_0_12px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]' : 'text-zinc-700 dark:text-zinc-400'",
      "          }`}>",
      "           {label}",
      "          </span>",
      "        </div>",
      "      </button>",
      "    </div>",
      "  );",
      "}"
    ].join('\n')
  }
};
const INITIAL_COMPONENTS: any[] = []

function ButtonPreview({ comp }: { comp: any }) {
  if (comp.style === 'ascii-glitch') {
    return <AsciiGlitchRipple className="text-xl font-bold font-mono tracking-widest text-black dark:text-white px-8 py-4 bg-white/5 border border-white/10 rounded-xl">HOVER ME</AsciiGlitchRipple>
  }
  if (comp.style === 'cyber-rocker') {
    return <CyberRockerToggle />
  }
  if (comp.style === 'haptic-press') {
    return <HapticPressButton>Press Me</HapticPressButton>
  }
  if (comp.style === 'neo-slide') {
    return <NeoSlideButton />
  }
  if (comp.style === 'aesthetic-gloss') {
    return <AestheticGlossButton />
  }
  if (comp.style === 'liquid-metal') {
    return <LiquidMetalButton>Request Access</LiquidMetalButton>
  }
  if (comp.style === 'premium-glow') {
    return <AnimatedPremiumButton href="#" text={comp.name} />
  }
  if (comp.style === 'digital-hover') {
    return <DigitalHoverButton label={comp.name} />
  }
  if (comp.style === 'magnetic') {
    return <button className="rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-3 font-medium text-white shadow-xl shadow-black/50 transition-colors hover:-translate-y-1 hover:bg-zinc-800">{comp.name}</button>
  }
  if (comp.style === 'aurora') {
    return <button className="rounded-lg bg-gradient-to-r from-teal-400 to-emerald-400 px-6 py-3 font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.5)]">{comp.name}</button>
  }
  if (comp.style === 'shine') {
    return <button className="group relative overflow-hidden rounded-xl border border-white/10 bg-slate-900 px-6 py-3 font-semibold text-white"><span className="relative z-10">{comp.name}</span><div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" /></button>
  }
  if (comp.style === 'morph') {
    return <button className="rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-violet-600 px-6 py-3 font-bold text-white transition-all duration-500 hover:rounded-[70%_30%_30%_70%/70%_70%_30%_30%] hover:bg-violet-500">{comp.name}</button>
  }
  if (comp.style === 'spotlight') {
    return <button className="rounded-lg border-t-2 border-primary bg-zinc-950 px-6 py-3 font-medium text-white shadow-[0_-5px_20px_-10px_var(--primary)] transition-colors hover:bg-zinc-900">{comp.name}</button>
  }
  if (comp.style === 'glass') {
    return <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10">{comp.name}</button>
  }
  if (comp.style === 'neon-trace') {
    return <button className="rounded-lg border border-pink-500 bg-black px-6 py-3 font-bold text-pink-500 transition-all hover:bg-pink-500/10 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]">{comp.name}</button>
  }
  if (comp.style === 'minimal-dot') {
    return <button className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-2.5 font-medium text-zinc-300 transition-colors hover:bg-zinc-800"><span className="size-2 animate-pulse rounded-full bg-emerald-500" /> {comp.name}</button>
  }
  if (comp.style === 'cyberpunk') {
    return <button className="border-2 border-yellow-400 bg-yellow-400 px-6 py-3 font-black tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-yellow-400" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)' }}>{comp.name}</button>
  }
  if (comp.style === '3d-push') {
    return <button className="rounded-xl border-b-4 border-indigo-700 bg-indigo-500 px-6 py-3 font-bold text-white transition-all active:translate-y-1 active:border-b-0">{comp.name}</button>
  }
  if (comp.style === 'gradient') {
    return <button className="rounded-full bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-500 px-6 py-3 font-bold text-white transition-transform hover:scale-105">{comp.name}</button>
  }
  if (comp.style === 'glitch') {
    return <button className="border border-white/20 bg-black px-6 py-3 font-bold tracking-widest text-white uppercase transition-colors hover:border-red-500 hover:text-red-500">{comp.name}</button>
  }
  if (comp.style === 'ripple') {
    return <button className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition-all hover:bg-blue-700 active:scale-95">{comp.name}</button>
  }
  if (comp.style === 'pixel') {
    return <button className="border-4 border-black bg-white px-6 py-3 font-mono font-bold text-black shadow-[4px_4px_0_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">{comp.name}</button>
  }
  
  // Default fallback
  return (
    <button className="group/btn relative overflow-hidden rounded-xl border border-border/40 bg-background/80 px-6 py-3 text-sm font-semibold text-foreground/80 transition-all duration-500 hover:scale-105 hover:border-primary/50 hover:bg-background hover:text-foreground hover:shadow-[0_0_20px_-5px_var(--primary)] active:scale-95">
      <span className="relative z-10">{comp.name}</span>
      <div className="absolute inset-0 z-0 bg-primary/10 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
    </button>
  )
}

export default function ComponentsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [viewSource, setViewSource] = useState<string | null>(null)
  const [darkPreview, setDarkPreview] = useState<Record<string, boolean>>({})
  const [componentsList, setComponentsList] = useState(INITIAL_COMPONENTS)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const router = useRouter()
  const { currency, getPrice, loading } = useGeoPricing()

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/components`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        })
        const data = (await res.json()) as any
        if (data && data.data) {
          const fetchedComponents = data.data
          setComponentsList(fetchedComponents)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    void fetchComponents()
  }, [router])

  const handleUnlock = async (comp: typeof INITIAL_COMPONENTS[0]) => {
    if (comp.unlocked) {
      setViewSource(comp.id)
      return
    }

    try {
      setIsProcessing(comp.id)
      const token = localStorage.getItem("token")
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/component`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ componentId: comp.id, currency })
      })
      const data = (await res.json()) as any
      
      if (!data.success) {
        toast.error("Failed to initiate payment")
        setIsProcessing(null)
        return
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "OpenButton",
        description: `Unlock ${data.component.name}`,
        order_id: data.orderId,
        handler: async function (response: any) {
          const token = localStorage.getItem("token")
          const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/verify`, {
            method: "POST",
            headers: { 
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              componentId: comp.id
            })
          })
          const verifyData = (await verifyRes.json()) as any
          if (verifyData.success) {
            toast.success("Payment successful! Component unlocked.")
            setComponentsList(prev => prev.map(c => c.id === comp.id ? { ...c, unlocked: true } : c))
            setViewSource(comp.id)
            setIsProcessing(null)
          } else {
            toast.error("Payment verification failed. Please contact support with your payment ID: " + response.razorpay_payment_id)
            setIsProcessing(null)
          }
        },
        prefill: {
          name: JSON.parse(localStorage.getItem("user") ?? "{}")?.name ?? "",
          email: JSON.parse(localStorage.getItem("user") ?? "{}")?.email ?? "",
          contact: ""
        },
        theme: {
          color: "#3b82f6"
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(null)
          }
        }
      }
      
      const rzp = new (window as any).Razorpay(options)
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error.description)
        setIsProcessing(null)
      })
      rzp.open()
      
    } catch (err) {
      toast.error("Something went wrong.")
      setIsProcessing(null)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(COMPONENT_DETAILS[activeComp?.style || '']?.code || '')
    setCopied(true)
    toast.success("Code copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const filtered = componentsList.filter(
    (c) => c.category !== 'Background Effects' && (activeCategory === "All" || c.category === activeCategory)
  )
  const activeComp = componentsList.find(c => c.id === viewSource)

  const togglePreviewMode = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    e.preventDefault()
    setDarkPreview(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-border/40 bg-primary/10 text-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
              <path d="M12 2L2 7l10 5 10-5-10-5Z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Premium UI Library</h1>
            <p className="text-sm text-foreground/50">Browse, preview, and unlock premium interactive UI components</p>
          </div>
        </div>
      </motion.div>

            {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {['All', 'Buttons', 'Motion Effects'].map(cat => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-foreground/[0.03] text-foreground/70 hover:bg-foreground/10"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Component grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[340px] animate-pulse rounded-[20px] border border-border/40 bg-foreground/[0.02]"
              />
            ))
          ) : (
            filtered.map((comp, i) => {
              const isComingSoon = false  // all components are real — backend controls availability
            const isDark = darkPreview[comp.id] ?? false

            return (
            <motion.div
              key={comp.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className={`group relative overflow-hidden rounded-[20px] border bg-white shadow-sm transition-all hover:shadow-md ${isComingSoon ? "border-gray-100 opacity-60" : "border-gray-200"}`}
            >
              {/* Preview area */}
              <div className={`relative m-2 flex h-[180px] items-center justify-center overflow-hidden rounded-[16px] ${isDark ? 'dark bg-[#0d1117] text-white' : 'bg-[#fafafa] text-black'} transition-colors duration-300`}>
                {/* Simulated dots background using pseudo-element or SVG */}
                <div className={`absolute inset-0 opacity-40 ${isDark ? 'bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1.5px,transparent_1.5px)]' : 'bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_1.5px,transparent_1.5px)]'} bg-[length:16px_16px]`} />

                {!isComingSoon && (
                  <>
                    {/* Top Right Hover Badge */}
                    <div className={`absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${isDark ? 'border-gray-700 bg-black/50 text-gray-400' : 'border-gray-200 bg-white/80 text-gray-500'}`}>
                      <span className="size-1.5 rounded-full bg-emerald-500/80" />
                      hover to preview
                    </div>

                    {/* Top Left Dark Mode Toggle */}
                    <button onClick={(e) => togglePreviewMode(e, comp.id)} className={`absolute top-3 left-3 z-10 flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${isDark ? 'border-gray-700 bg-black/50 text-gray-400 hover:text-white' : 'border-gray-200 bg-white/80 text-gray-500 hover:text-black'}`}>
                       {isDark ? (
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                       ) : (
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                       )}
                    </button>
                    
                    <div className="relative z-10">
                      <ButtonPreview comp={comp} />
                    </div>
                  </>
                )}

                {isComingSoon && (
                  <div className="relative z-20 flex flex-col items-center justify-center gap-2">
                    <div className="flex size-10 items-center justify-center text-gray-400">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="font-mono text-[12px] font-bold tracking-widest text-gray-500 uppercase">Coming Soon</p>
                      <p className="mt-1 font-mono text-[9px] text-gray-400">In Development</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="px-5 py-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-[16px] font-bold text-black">{comp.name}</h3>
                  <span className="font-mono text-[15px] font-bold tracking-tight text-[#ffaa00]">
                    {!comp.isPremium ? "FREE" : !loading ? `${getPrice('component').symbol}${getPrice('component').value}` : ""}
                  </span>
                </div>
                
                {/* Badges row */}
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono tracking-wider text-gray-400">ANIMATED</span>
                  <span className="text-gray-300">|</span>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-gray-500">React</span>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-gray-500">Tailwind</span>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex border-t border-gray-100">
                <button
                  type="button"
                  disabled={isComingSoon}
                  onClick={() => {}}
                  className={`flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider transition-colors ${isComingSoon ? 'cursor-not-allowed text-gray-300' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                  SAVE
                </button>
                <div className="w-px bg-gray-100" />
                {comp.unlocked && !isComingSoon ? (
                  <button
                    type="button"
                    onClick={() => setViewSource(comp.id)}
                    className="flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider text-emerald-500 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    GET CODE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isProcessing === comp.id || isComingSoon}
                    onClick={() => !isComingSoon && handleUnlock(comp)}
                    className={`flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider transition-colors ${isComingSoon ? 'cursor-not-allowed text-gray-300' : 'text-[#ff3333] hover:bg-red-50'}`}
                  >
                    {isProcessing === comp.id ? "PROCESSING..." : "BUY NOW"}
                    {!isProcessing && !isComingSoon && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>}
                  </button>
                )}
              </div>
            </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      {!isLoading && (
        <div className="mt-12 mb-8 rounded-3xl border border-primary/20 bg-primary/[0.03] p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Unlock the Ultimate UI Toolkit</h2>
          <p className="mx-auto mt-3 max-w-lg text-foreground/60">
            Get instant access to all 30 premium components, full source code, and commercial usage rights.
          </p>
          <button onClick={() => router.push('/dashboard/pricing')} className="mt-8 rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground shadow-sm transition-all hover:scale-[1.02] hover:bg-primary/90 active:scale-[0.98]">
            Unlock All Components for {!loading ? `${getPrice('bundle').symbol}${getPrice('bundle').value}` : "..."}
          </button>
        </div>
      )}

      {/* Premium Source Code Modal */}
      <AnimatePresence>
        {viewSource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setViewSource(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)]"
            >
              {/* Terminal header bar */}
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#161b22] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  {/* Mac-style traffic lights */}
                  <div className="flex items-center gap-1.5">
                    <div className="size-3 rounded-full bg-[#ff5f57]" />
                    <div className="size-3 rounded-full bg-[#febc2e]" />
                    <div className="size-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="h-4 w-px bg-white/10" />
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3.5 text-[#58a6ff]">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                    </svg>
                    <span className="font-mono text-[11px] font-medium text-[#8b949e]">{COMPONENT_DETAILS[activeComp?.style || '']?.filename || 'Button.tsx'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Dependencies badge */}
                  <div className="flex items-center gap-1.5 rounded-md border border-[#30363d] bg-[#21262d] px-2.5 py-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3 text-[#58a6ff]">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 7-9-4-9 4m18 0-9 4m9-4v10l-9 4m0-14L3 7m9 4v10M3 7v10l9 4" />
                    </svg>
                    <span className="font-mono text-[9px] text-[#8b949e]">{COMPONENT_DETAILS[activeComp?.style || '']?.deps || 'react'}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewSource(null)}
                    className="flex size-7 items-center justify-center rounded-lg bg-white/[0.04] text-[#8b949e] transition-colors hover:bg-white/[0.08] hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Install command bar */}
              <div className="border-b border-white/[0.06] bg-[#0d1117] px-5 py-2.5">
                <div className="flex items-center gap-2 rounded-lg border border-[#30363d] bg-[#161b22] px-3 py-2">
                  <span className="font-mono text-[11px] text-[#3fb950]">$</span>
                  <code className="font-mono text-[11px] text-[#8b949e]">
                    {COMPONENT_DETAILS[activeComp?.style || '']?.install || 'npm i react'}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(COMPONENT_DETAILS[activeComp?.style || '']?.install || 'npm i react')
                      toast.success("Install command copied!")
                    }}
                    className="ml-auto flex items-center gap-1 rounded border border-[#30363d] bg-[#21262d] px-2 py-0.5 font-mono text-[9px] text-[#8b949e] transition-colors hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-2.5">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    copy
                  </button>
                </div>
              </div>

              {/* Syntax-highlighted code */}
              <div className="relative max-h-[55vh] overflow-y-auto">
                <div className={activeComp?.unlocked ? "" : "pointer-events-none opacity-40 blur-[8px] select-none"}>
                  <SyntaxHighlighter
                    language="tsx"
                    style={oneDark}
                    customStyle={{
                      margin: 0,
                      padding: "20px 24px",
                      background: "#0d1117",
                      fontSize: "12.5px",
                      lineHeight: "1.7",
                      fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
                    }}
                    showLineNumbers
                    lineNumberStyle={{
                      color: "#484f58",
                      minWidth: "2.5em",
                      paddingRight: "16px",
                      userSelect: "none",
                    }}
                  >
                    {COMPONENT_DETAILS[activeComp?.style || '']?.code || '// Component code goes here...'}
                  </SyntaxHighlighter>
                </div>

                {!activeComp?.unlocked && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-[#0d1117]/90 via-transparent to-transparent p-6">
                     <div className="flex max-w-sm flex-col items-center rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-2xl backdrop-blur-md">
                       <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                       </div>
                       <h3 className="mb-2 text-lg font-bold text-white">Component Locked</h3>
                       <p className="mb-6 text-sm text-[#8b949e]">Unlock {activeComp?.name} to get the full source code and use it in your projects.</p>
                       <button onClick={() => { setViewSource(null); handleUnlock(activeComp); }} className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:opacity-90">
                          Unlock Component ({!loading ? `${getPrice('component').symbol}${getPrice('component').value}` : "..."})
                       </button>
                       <button onClick={() => router.push('/dashboard/pricing')} className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-bold text-white transition-all hover:bg-white/[0.08]">
                          Unlock All 30 for {!loading ? `${getPrice('bundle').symbol}${getPrice('bundle').value}` : "..."}
                       </button>
                     </div>
                  </div>
                )}
              </div>

              {/* Footer action bar */}
              <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#161b22] px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex size-5 items-center justify-center rounded bg-emerald-500/10 text-emerald-500">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="size-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-mono text-[10px] text-[#8b949e]">Premium Glow · React + Tailwind CSS</span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 ${
                    copied
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-[#238636] text-white hover:bg-[#2ea043]"
                  }`}
                >
                  {copied ? (
                    <>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="size-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}