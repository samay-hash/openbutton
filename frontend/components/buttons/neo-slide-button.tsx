"use client"

import React, { useState, useRef, useCallback } from "react"
import { cn } from "@/lib/utils"

interface NeoSlideButtonProps {
  onSlideComplete?: () => void
  label?: string
  className?: string
}

export default function NeoSlideButton({
  onSlideComplete,
  label = "Slide to confirm",
  className,
}: NeoSlideButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const [offsetX, setOffsetX] = useState(0)
  const [completed, setCompleted] = useState(false)
  const startXRef = useRef(0)
  const maxRef = useRef(0)

  const thumbWidth = 72

  const getMax = useCallback(() => {
    if (!containerRef.current) return 0
    return containerRef.current.offsetWidth - thumbWidth - 8
  }, [])

  const handlePointerDown = (e: React.PointerEvent) => {
    if (completed) return
    e.preventDefault()
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    startXRef.current = e.clientX - offsetX
    maxRef.current = getMax()
    setDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const raw = e.clientX - startXRef.current
    const clamped = Math.max(0, Math.min(raw, maxRef.current))
    setOffsetX(clamped)
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
    if (offsetX >= maxRef.current * 0.85) {
      setOffsetX(maxRef.current)
      setCompleted(true)
      onSlideComplete?.()
    } else {
      setOffsetX(0)
    }
  }

  const reset = () => {
    setCompleted(false)
    setOffsetX(0)
  }

  return (
    <div
      ref={containerRef}
      onClick={completed ? reset : undefined}
      className={cn(
        "relative flex h-[72px] w-[220px] items-center rounded-full p-1 select-none",
        // Light mode
        "bg-gradient-to-b from-zinc-200 to-zinc-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),0_4px_16px_rgba(0,0,0,0.1),0_1px_2px_rgba(0,0,0,0.06)]",
        // Dark mode
        "dark:from-[#1a1a1e] dark:to-[#111114] dark:shadow-[inset_0_2px_4px_rgba(255,255,255,0.03),inset_0_-2px_6px_rgba(0,0,0,0.4),0_8px_32px_rgba(0,0,0,0.6),0_2px_4px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      {/* Glossy sheen on outer pill */}
      <div className="pointer-events-none absolute inset-x-4 top-[2px] h-[40%] rounded-full bg-gradient-to-b from-white/10 dark:from-white/[0.06] to-transparent" />

      {/* Label text */}
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-end pr-6 text-[13px] font-medium tracking-wide transition-opacity duration-300",
          "text-zinc-400 dark:text-zinc-500",
          offsetX > 20 ? "opacity-0" : "opacity-100"
        )}
      >
        {completed ? "✓ Done" : label}
      </span>

      {/* Sliding thumb */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          transform: `translateX(${offsetX}px)`,
          transition: dragging ? "none" : "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className={cn(
          "relative z-10 flex h-[64px] w-[72px] cursor-grab items-center justify-center rounded-full touch-none active:cursor-grabbing",
          // Light mode thumb
          "bg-gradient-to-b from-zinc-100 to-zinc-200 shadow-[0_2px_8px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.08)]",
          // Dark mode thumb
          "dark:from-[#222228] dark:to-[#18181c] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5),0_1px_2px_rgba(0,0,0,0.3)]",
          // Prismatic border
          "ring-1 ring-zinc-300/50 dark:ring-white/[0.08]"
        )}
      >
        {/* Prismatic rainbow edge glow */}
        <div className="pointer-events-none absolute -inset-[1px] rounded-full opacity-60 dark:opacity-40"
          style={{
            background: "conic-gradient(from 180deg, transparent 0%, #ff6b3520 15%, #3b82f620 30%, transparent 45%, transparent 55%, #8b5cf620 70%, #f59e0b20 85%, transparent 100%)",
          }}
        />

        {/* Inner highlight ring */}
        <div className="pointer-events-none absolute inset-[1px] rounded-full ring-1 ring-inset ring-white/20 dark:ring-white/[0.06]" />

        {/* Glossy sheen on thumb */}
        <div className="pointer-events-none absolute inset-x-2 top-[2px] h-[45%] rounded-full bg-gradient-to-b from-white/30 dark:from-white/[0.08] to-transparent" />

        {/* Arrow icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "size-5 transition-all duration-300",
            "text-zinc-500 dark:text-zinc-400",
            completed && "rotate-90 text-emerald-500 dark:text-emerald-400"
          )}
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </div>
    </div>
  )
}
