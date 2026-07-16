"use client"

import React, { useRef, useState } from "react"
import { cn } from "@/lib/utils"

export default function AestheticGlossButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleMouseEnter = () => setOpacity(1)
  const handleMouseLeave = () => setOpacity(0)

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative inline-flex h-11 items-center justify-center overflow-hidden rounded-full bg-white px-8 py-2 font-medium text-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,0,0,0.05)] active:scale-[0.98] dark:bg-zinc-950 dark:text-zinc-100 dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]",
        "border border-zinc-200 dark:border-white/5",
        "shadow-[inset_0_-2px_10px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.1)]",
        "dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-1px_1px_rgba(255,255,255,0.05),0_4px_10px_rgba(0,0,0,0.2)]",
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 dark:mix-blend-overlay"
        style={{
          opacity,
          background: `radial-gradient(80px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.2), transparent 100%)`,
        }}
      />
      
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
