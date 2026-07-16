"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"

interface CyberRockerToggleProps {
  defaultOn?: boolean
  onChange?: (val: boolean) => void
  className?: string
}

export default function CyberRockerToggle({
  defaultOn = true,
  onChange,
  className,
}: CyberRockerToggleProps) {
  const [isOn, setIsOn] = useState(defaultOn)

  const toggle = () => {
    const next = !isOn
    setIsOn(next)
    onChange?.(next)
  }

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center p-[6px] rounded-xl select-none transition-colors",
        // Light mode outer
        "bg-zinc-200/80 shadow-[inset_0_2px_8px_rgba(0,0,0,0.1),0_1px_0_rgba(255,255,255,1)]",
        // Dark mode outer
        "dark:bg-[#111113] dark:shadow-[inset_0_4px_12px_rgba(0,0,0,1),inset_0_8px_24px_rgba(0,0,0,0.8),0_1px_1px_rgba(255,255,255,0.05)]",
        className
      )}
    >
      {/* Green floor glow bleeding out when ON */}
      <div
        className={cn(
          "absolute bottom-0 left-4 h-4 w-16 rounded-full blur-[12px] transition-opacity duration-500",
          "bg-emerald-400 dark:bg-[#84cc16]",
          isOn ? "opacity-60 dark:opacity-40" : "opacity-0"
        )}
      />

      <button
        type="button"
        onClick={toggle}
        className="relative flex h-[52px] w-[128px] overflow-hidden rounded-[6px] outline-none"
      >
        {/* Left Side (ON) */}
        <div
          className={cn(
            "relative flex flex-1 items-center justify-center font-bold tracking-wide text-[14px] transition-all duration-300",
            isOn
              ? [
                  "z-0",
                  "bg-zinc-200/50 shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)] text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]",
                  "dark:bg-gradient-to-b dark:from-[#050505] dark:to-[#111111] dark:shadow-[inset_0_6px_12px_rgba(0,0,0,1)] dark:text-[#bef264] dark:drop-shadow-[0_0_12px_rgba(190,242,100,0.8)]"
                ]
              : [
                  "z-10",
                  "bg-gradient-to-b from-white to-zinc-100 shadow-[4px_0_12px_rgba(0,0,0,0.1)] text-zinc-400",
                  "dark:from-[#2a2a2e] dark:to-[#18181b] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),4px_0_12px_rgba(0,0,0,1)] dark:text-[#111111] dark:drop-shadow-[0_1px_0_rgba(255,255,255,0.1)]"
                ]
          )}
        >
          {/* Inner green glow when ON */}
          {isOn && (
            <div className="absolute inset-0 bg-emerald-400 dark:bg-[#bef264] opacity-[0.05] dark:opacity-10 blur-md" />
          )}

          <span>ON</span>

          {/* Highlights when raised (OFF state) */}
          {!isOn && (
            <>
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-black/5 dark:via-white/20 to-transparent" />
              <div className="absolute inset-y-0 left-0 w-[1px] bg-black/5 dark:bg-white/5" />
              <div className="absolute inset-y-0 right-0 w-[1px] bg-white/50 dark:bg-white/10" />
            </>
          )}
        </div>

        {/* Right Side (OFF) */}
        <div
          className={cn(
            "relative flex flex-1 items-center justify-center font-bold tracking-wide text-[14px] transition-all duration-300",
            !isOn
              ? [
                  "z-0",
                  "bg-zinc-200/50 shadow-[inset_0_4px_8px_rgba(0,0,0,0.1)] text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]",
                  "dark:bg-gradient-to-b dark:from-[#050505] dark:to-[#111111] dark:shadow-[inset_0_6px_12px_rgba(0,0,0,1)] dark:text-[#ef4444] dark:drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]"
                ]
              : [
                  "z-10",
                  "bg-gradient-to-b from-white to-zinc-100 shadow-[-4px_0_12px_rgba(0,0,0,0.1)] text-zinc-400",
                  "dark:from-[#2a2a2e] dark:to-[#18181b] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),-4px_0_12px_rgba(0,0,0,1)] dark:text-[#111111] dark:drop-shadow-[0_1px_0_rgba(255,255,255,0.1)]"
                ]
          )}
        >
          {/* Inner red glow when OFF */}
          {!isOn && (
            <div className="absolute inset-0 bg-red-500 dark:bg-[#ef4444] opacity-[0.05] dark:opacity-10 blur-md" />
          )}

          <span>OFF</span>

          {/* Highlights when raised (ON state) */}
          {isOn && (
            <>
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-black/5 dark:via-white/20 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-[1px] bg-black/5 dark:bg-white/5" />
              <div className="absolute inset-y-0 left-0 w-[1px] bg-white/50 dark:bg-white/10" />
            </>
          )}
        </div>
      </button>
    </div>
  )
}
