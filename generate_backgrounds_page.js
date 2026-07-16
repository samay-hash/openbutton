const fs = require('fs');

const waveGridCode = fs.readFileSync('frontend/components/backgrounds/wave-grid-background.tsx', 'utf8');
const arrWaveGrid = waveGridCode.split('\n').map(l => JSON.stringify(l));

const pageTsx = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import WaveGridBackground from "@/components/backgrounds/wave-grid-background"

const CODE = [
  ${arrWaveGrid.join(',\n  ')}
].join('\\n')

export default function BackgroundsPage() {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CODE)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
        <h1 className="text-3xl font-bold tracking-tight mb-2">Wave Grid</h1>
        <p className="text-foreground/60 text-lg">
          Interactive 3D grid of cubes rippling with cursor-driven waves
        </p>
      </motion.div>

      {/* Tabs & Controls */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex rounded-lg bg-background border border-border/40 p-1">
          <button
            onClick={() => setActiveTab('preview')}
            className={\`px-4 py-1.5 text-sm font-medium rounded-md transition-colors \${activeTab === 'preview' ? 'bg-primary/10 text-primary' : 'text-foreground/60 hover:text-foreground'}\`}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={\`px-4 py-1.5 text-sm font-medium rounded-md transition-colors \${activeTab === 'code' ? 'bg-primary/10 text-primary' : 'text-foreground/60 hover:text-foreground'}\`}
          >
            Code
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 rounded-lg bg-background border border-border/40 px-3 py-1.5">
            <span className="text-xs font-mono text-foreground/50">npm i three clsx tailwind-merge</span>
            <button
              onClick={async () => {
                await navigator.clipboard.writeText("npm i three clsx tailwind-merge")
              }}
              className="ml-2 text-foreground/40 hover:text-foreground transition-colors"
            >
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </button>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {copied ? (
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            ) : (
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            )}
            Copy Code
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative rounded-2xl border border-border/40 bg-black overflow-hidden" style={{ minHeight: '600px' }}>
        <AnimatePresence mode="wait">
          {activeTab === 'preview' ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <WaveGridBackground>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <h2 className="text-4xl sm:text-6xl font-bold text-white drop-shadow-xl tracking-tight mb-4">Wave Grid</h2>
                  <p className="text-white/80 text-lg sm:text-xl drop-shadow-md">Move your cursor across the grid to send ripples</p>
                </div>
              </WaveGridBackground>
            </motion.div>
          ) : (
            <motion.div
              key="code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#0d1117] overflow-auto p-6"
            >
              <pre className="text-sm font-mono text-[#c9d1d9]">
                <code>{CODE}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
`

fs.mkdirSync('frontend/app/dashboard/backgrounds', { recursive: true });
fs.writeFileSync('frontend/app/dashboard/backgrounds/page.tsx', pageTsx);
