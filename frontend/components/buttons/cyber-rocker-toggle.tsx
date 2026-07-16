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
        "relative inline-flex items-center justify-center p-[6px] rounded-xl select-none",
        "bg-[#111113] shadow-[inset_0_4px_12px_rgba(0,0,0,1),inset_0_8px_24px_rgba(0,0,0,0.8),0_1px_1px_rgba(255,255,255,0.05)]",
        className
      )}
    >
      {/* Green floor glow bleeding out when ON */}
      <div
        className={cn(
          "absolute bottom-0 left-4 h-4 w-16 rounded-full bg-[#84cc16] blur-[12px] transition-opacity duration-500",
          isOn ? "opacity-40" : "opacity-0"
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
              ? "z-0 bg-gradient-to-b from-[#050505] to-[#111111] shadow-[inset_0_6px_12px_rgba(0,0,0,1)] text-[#bef264]"
              : "z-10 bg-gradient-to-b from-[#2a2a2e] to-[#18181b] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),4px_0_12px_rgba(0,0,0,1)] text-[#111111]"
          )}
          style={{
            textShadow: isOn
              ? "0 0 12px rgba(190,242,100,0.9), 0 0 24px rgba(190,242,100,0.4)"
              : "0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {/* Inner green glow when ON */}
          {isOn && (
            <div className="absolute inset-0 bg-[#bef264] opacity-10 blur-md" />
          )}

          <span>ON</span>

          {/* Highlights when raised (OFF state) */}
          {!isOn && (
            <>
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="absolute inset-y-0 left-0 w-[1px] bg-white/5" />
              <div className="absolute inset-y-0 right-0 w-[1px] bg-white/10" />
            </>
          )}
        </div>

        {/* Right Side (OFF) */}
        <div
          className={cn(
            "relative flex flex-1 items-center justify-center font-bold tracking-wide text-[14px] transition-all duration-300",
            !isOn
              ? "z-0 bg-gradient-to-b from-[#050505] to-[#111111] shadow-[inset_0_6px_12px_rgba(0,0,0,1)] text-[#ef4444]"
              : "z-10 bg-gradient-to-b from-[#2a2a2e] to-[#18181b] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),-4px_0_12px_rgba(0,0,0,1)] text-[#111111]"
          )}
          style={{
            textShadow: !isOn
              ? "0 0 12px rgba(239,68,68,0.9), 0 0 24px rgba(239,68,68,0.4)"
              : "0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {/* Inner red glow when OFF */}
          {!isOn && (
            <div className="absolute inset-0 bg-[#ef4444] opacity-10 blur-md" />
          )}

          <span>OFF</span>

          {/* Highlights when raised (ON state) */}
          {isOn && (
            <>
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-[1px] bg-white/5" />
              <div className="absolute inset-y-0 left-0 w-[1px] bg-white/10" />
            </>
          )}
        </div>
      </button>
    </div>
  )
}
