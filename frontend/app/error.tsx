"use client"

import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("App boundary caught error:", error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full p-6 text-center border border-red-500/20 rounded-xl bg-red-500/5">
      <h2 className="text-xl font-bold text-red-400 mb-2">Component Error</h2>
      <p className="text-sm text-zinc-400 mb-6 max-w-sm">
        Something went wrong while loading this section.
      </p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
      >
        Try Again
      </button>
    </div>
  )
}
