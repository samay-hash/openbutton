"use client"

import React, { useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface HapticPressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  variant?: "default" | "danger" | "success"
}

export default function HapticPressButton({
  children = "Press Me",
  variant = "default",
  className,
  onClick,
  ...props
}: HapticPressButtonProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const idRef = useRef(0)

  const variantStyles = {
    default: {
      bg: "from-zinc-100 via-zinc-50 to-white dark:from-zinc-800 dark:via-zinc-800/90 dark:to-zinc-900",
      shadow: "shadow-[0_6px_0_0_#a1a1aa,0_6px_16px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_6px_0_0_#27272a,0_6px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)]",
      pressedShadow: "shadow-[0_2px_0_0_#a1a1aa,0_2px_8px_rgba(0,0,0,0.08),inset_0_1px_4px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_0_0_#27272a,0_2px_8px_rgba(0,0,0,0.3),inset_0_2px_6px_rgba(0,0,0,0.2)]",
      text: "text-zinc-700 dark:text-zinc-100",
      ring: "ring-zinc-300/50 dark:ring-zinc-600/30",
      rippleColor: "bg-zinc-400/20 dark:bg-white/10",
      glow: "",
    },
    danger: {
      bg: "from-red-400 via-red-500 to-red-600 dark:from-red-500 dark:via-red-600 dark:to-red-700",
      shadow: "shadow-[0_6px_0_0_#b91c1c,0_6px_16px_rgba(220,38,38,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] dark:shadow-[0_6px_0_0_#7f1d1d,0_6px_16px_rgba(220,38,38,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]",
      pressedShadow: "shadow-[0_2px_0_0_#b91c1c,0_2px_8px_rgba(220,38,38,0.15),inset_0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[0_2px_0_0_#7f1d1d,0_2px_8px_rgba(220,38,38,0.2),inset_0_2px_6px_rgba(0,0,0,0.2)]",
      text: "text-white",
      ring: "ring-red-400/30",
      rippleColor: "bg-white/20",
      glow: "hover:shadow-[0_6px_0_0_#b91c1c,0_6px_24px_rgba(220,38,38,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
    },
    success: {
      bg: "from-emerald-400 via-emerald-500 to-emerald-600 dark:from-emerald-500 dark:via-emerald-600 dark:to-emerald-700",
      shadow: "shadow-[0_6px_0_0_#047857,0_6px_16px_rgba(16,185,129,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] dark:shadow-[0_6px_0_0_#064e3b,0_6px_16px_rgba(16,185,129,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]",
      pressedShadow: "shadow-[0_2px_0_0_#047857,0_2px_8px_rgba(16,185,129,0.15),inset_0_2px_6px_rgba(0,0,0,0.15)] dark:shadow-[0_2px_0_0_#064e3b,0_2px_8px_rgba(16,185,129,0.2),inset_0_2px_6px_rgba(0,0,0,0.2)]",
      text: "text-white",
      ring: "ring-emerald-400/30",
      rippleColor: "bg-white/20",
      glow: "hover:shadow-[0_6px_0_0_#047857,0_6px_24px_rgba(16,185,129,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
    },
  }

  const v = variantStyles[variant]

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    setIsPressed(true)
    const rect = buttonRef.current?.getBoundingClientRect()
    if (rect) {
      idRef.current += 1
      setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, id: idRef.current })
    }
  }

  const handlePointerUp = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsPressed(false)
    onClick?.(e)
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => setIsPressed(false)}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl px-8 py-3.5 font-semibold text-[15px] tracking-[-0.01em] outline-none select-none",
        "bg-gradient-to-b",
        v.bg,
        v.text,
        "ring-1",
        v.ring,
        "transition-all duration-150 ease-[cubic-bezier(0.2,1,0.2,1)]",
        isPressed
          ? `translate-y-[4px] ${v.pressedShadow}`
          : `translate-y-0 ${v.shadow} ${v.glow}`,
        "active:duration-75",
        className
      )}
      {...props}
    >
      {/* Top shine */}
      <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/60 dark:via-white/15 to-transparent" />

      {/* Inner glow on top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-white/30 dark:from-white/[0.06] to-transparent rounded-t-2xl" />

      {/* Ripple */}
      {ripple && (
        <span
          key={ripple.id}
          className={cn("absolute rounded-full scale-0 animate-[ripple_600ms_ease-out_forwards]", v.rippleColor)}
          style={{
            left: ripple.x - 50,
            top: ripple.y - 50,
            width: 100,
            height: 100,
          }}
        />
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
