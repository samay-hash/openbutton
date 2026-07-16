"use client"

import React, { useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface GlassToggleProps {
  options?: [string, string]
  defaultActive?: 0 | 1
  onChange?: (index: number, label: string) => void
  className?: string
}

export default function GlassToggleButton({
  options = ["Inbox", "Draft"],
  defaultActive = 0,
  onChange,
  className,
}: GlassToggleProps) {
  const [active, setActive] = useState(defaultActive)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  const handleClick = (index: 0 | 1) => {
    setActive(index)
    onChange?.(index, options[index])
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={cn(
        "relative inline-flex h-14 items-center rounded-full p-1 cursor-pointer select-none",
        "bg-white/[0.08] backdrop-blur-xl",
        "border border-white/[0.12]",
        "shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),inset_0_-1px_2px_rgba(0,0,0,0.15),0_8px_32px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      {/* Cursor-following specular highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500"
        style={{
          opacity: hovering ? 0.6 : 0,
          background: `radial-gradient(120px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.08), transparent 70%)`,
        }}
      />

      {/* Top edge highlight */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {options.map((label, i) => {
        const isActive = active === i
        return (
          <button
            key={label}
            type="button"
            onClick={() => handleClick(i as 0 | 1)}
            className={cn(
              "relative z-10 flex h-full min-w-[120px] items-center justify-center rounded-full px-8 text-[15px] font-medium tracking-[-0.01em] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isActive
                ? "bg-black/40 text-white shadow-[inset_0_2px_6px_rgba(0,0,0,0.4),inset_0_-1px_2px_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.2)]"
                : "bg-transparent text-white/50 hover:text-white/70"
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
