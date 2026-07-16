const fs = require('fs');

const waveGridCode = fs.readFileSync('frontend/components/backgrounds/wave-grid-background.tsx', 'utf8');
const arrWaveGrid = waveGridCode.split('\n').map(l => JSON.stringify(l));

const pageTsx = `"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
import { toast } from "react-hot-toast"
import { useGeoPricing } from "@/hooks/useGeoPricing"
import WaveGridBackground from "@/components/backgrounds/wave-grid-background"

const CODE = [
  ${arrWaveGrid.join(',\n  ')}
].join('\\n')

export default function BackgroundsPage() {
  const router = useRouter()
  const { currency, getPrice, loading: pricingLoading } = useGeoPricing()
  
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [componentData, setComponentData] = useState<any>(null)

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const res = await fetch(\`\${process.env.NEXT_PUBLIC_BACKEND_URL}/api/components\`, {
          headers: {
            "Authorization": \`Bearer \${token}\`
          }
        })
        const data = await res.json()
        
        // Find bg-1
        const bg1 = data.find((c: any) => c.id === 'bg-1')
        if (bg1) setComponentData(bg1)
      } catch (err) {
        console.error("Error fetching components:", err)
      } finally {
        setIsLoading(false)
      }
    }
    
    // Check if Razorpay script is loaded
    if (!(window as any).Razorpay) {
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.async = true
      document.body.appendChild(script)
    }

    fetchComponents()
  }, [router])

  const handleBuy = async () => {
    if (!componentData) return
    try {
      setIsProcessing(true)
      const token = localStorage.getItem("token")
      
      const orderRes = await fetch(\`\${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/create-order\`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": \`Bearer \${token}\`
        },
        body: JSON.stringify({ componentId: componentData.id, currency })
      })
      
      const orderData = await orderRes.json()
      if (!orderData.success) {
        toast.error(orderData.message || "Failed to create order")
        setIsProcessing(false)
        return
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "OpnBtn",
        description: \`Purchase \${componentData.name}\`,
        order_id: orderData.order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch(\`\${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/verify\`, {
            method: "POST",
            headers: { 
              "Content-Type": "application/json",
              "Authorization": \`Bearer \${token}\`
            },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              componentId: componentData.id
            })
          })
          const verifyData = await verifyRes.json()
          if (verifyData.success) {
            toast.success("Payment successful! Component unlocked.")
            setComponentData({ ...componentData, unlocked: true })
            setActiveTab('code')
          } else {
            toast.error("Payment verification failed. Please contact support.")
          }
          setIsProcessing(false)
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
            setIsProcessing(false)
          }
        }
      }
      
      const rzp = new (window as any).Razorpay(options)
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error.description)
        setIsProcessing(false)
      })
      rzp.open()
      
    } catch (err) {
      toast.error("Something went wrong.")
      setIsProcessing(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CODE)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  const isUnlocked = componentData?.unlocked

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
            Code {(!isUnlocked && !isLoading) && <span className="ml-1 text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-sm uppercase tracking-wider font-bold">Pro</span>}
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          {activeTab === 'code' && isUnlocked && (
            <div className="hidden sm:flex items-center gap-2 rounded-lg bg-background border border-border/40 px-3 py-1.5">
              <span className="text-xs font-mono text-foreground/50">npm i three clsx tailwind-merge</span>
              <button
                onClick={async () => {
                  await navigator.clipboard.writeText("npm i three clsx tailwind-merge")
                  toast.success("Install command copied!")
                }}
                className="ml-2 text-foreground/40 hover:text-foreground transition-colors"
              >
                <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              </button>
            </div>
          )}
          
          {(!isUnlocked && !isLoading) ? (
            <button
              onClick={handleBuy}
              disabled={isProcessing}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-1.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-70"
            >
              {isProcessing ? (
                <div className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              ) : (
                <>
                  Buy Now <span className="text-primary-foreground/80 font-normal">→</span>
                  <span className="ml-1 font-mono">{pricingLoading ? "..." : getPrice(componentData.price)}</span>
                </>
              )}
            </button>
          ) : (
            isUnlocked && activeTab === 'code' && (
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
            )
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="relative rounded-2xl border border-border/40 bg-black overflow-hidden" style={{ minHeight: '600px' }}>
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50">
            <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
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
                className="absolute inset-0 bg-[#0d1117]"
              >
                {!isUnlocked ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md p-6 text-center">
                    <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h3 className="mb-2 text-2xl font-bold text-white">Unlock Wave Grid</h3>
                    <p className="mb-8 max-w-md text-white/60">
                      Get access to the full source code and documentation for this premium background component.
                    </p>
                    <button
                      onClick={handleBuy}
                      disabled={isProcessing}
                      className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-lg font-bold text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all hover:scale-105 hover:bg-primary/90 disabled:opacity-70"
                    >
                      {isProcessing ? "Processing..." : \`Unlock for \${getPrice(componentData.price)}\`}
                    </button>
                  </div>
                ) : (
                  <div className="absolute inset-0 overflow-auto p-6">
                    <pre className="text-sm font-mono text-[#c9d1d9]">
                      <code>{CODE}</code>
                    </pre>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}
`

fs.writeFileSync('frontend/app/dashboard/backgrounds/page.tsx', pageTsx);
