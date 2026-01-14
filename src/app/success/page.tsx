'use client'

import { motion } from 'framer-motion'
import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import Link from 'next/link'

export default function SuccessPage() {
  useEffect(() => {
    // Fire confetti on load
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#f97316', '#fbbf24', '#22c55e', '#ffffff'],
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#f97316', '#fbbf24', '#22c55e', '#ffffff'],
      })
    }, 250)

    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen bg-char-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="text-8xl mb-6"
        >
          🔥
        </motion.div>

        <h1 className="font-display text-4xl font-black mb-4">
          You're <span className="fire-text">Fired Up!</span>
        </h1>

        <p className="text-char-400 text-lg mb-8">
          Welcome to Pro! You now have unlimited access to brutally honest landing page roasts.
        </p>

        <div className="card-charred p-6 mb-8 text-left">
          <h3 className="font-display font-bold mb-4">What's included:</h3>
          <ul className="space-y-3">
            {[
              'Unlimited landing page roasts',
              'Detailed category breakdowns',
              'AI-powered rewrite suggestions',
              'Export PDF reports',
              'Priority analysis queue',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-char-300">
                <svg className="w-5 h-5 text-flame-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Link href="/" className="btn-fire inline-flex items-center gap-2 text-lg">
          <span>Start Roasting</span>
          <span>→</span>
        </Link>

        <p className="text-char-600 text-sm mt-6">
          Questions? Email us at support@roastmylandingpage.com
        </p>
      </motion.div>
    </main>
  )
}
