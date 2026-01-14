'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UrlInput } from '@/components/UrlInput'
import { RoastDisplay } from '@/components/RoastDisplay'
import { RecentRoasts } from '@/components/RecentRoasts'
import { PricingSection } from '@/components/PricingSection'
import { FireBackground } from '@/components/FireBackground'
import { Footer } from '@/components/Footer'

export default function Home() {
  const [roastData, setRoastData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [roastCount, setRoastCount] = useState(48293)

  // Simulate live counter
  useEffect(() => {
    const interval = setInterval(() => {
      setRoastCount(prev => prev + Math.floor(Math.random() * 3))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleRoast = async (url: string) => {
    setIsLoading(true)
    setError(null)
    setRoastData(null)

    try {
      const response = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to roast')
      }

      setRoastData(data)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <FireBackground />
      
      {/* Hero Section */}
      <section className="relative z-10 px-4 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Live counter badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-char-900/80 border border-char-700 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-flame-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-flame-500"></span>
            </span>
            <span className="text-sm text-char-300">
              <span className="font-semibold text-white">{roastCount.toLocaleString()}</span> landing pages roasted
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
          >
            <span className="block text-white">Your Landing Page</span>
            <span className="block fire-text">Gets Roasted</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-char-400 max-w-2xl mx-auto mb-12 font-body"
          >
            Brutally honest AI feedback that'll make you laugh, cry, and finally fix your damn conversion rate.
          </motion.p>

          {/* URL Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <UrlInput onSubmit={handleRoast} isLoading={isLoading} />
          </motion.div>

          {/* Error display */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-4 bg-red-950/50 border border-red-800 rounded-lg text-red-400"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-12 text-char-500 text-sm"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-flame-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
              </svg>
              <span>No signup required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-flame-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
              </svg>
              <span>Results in 30 seconds</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-flame-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
              </svg>
              <span>Actionable feedback</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roast Display Section */}
      <AnimatePresence>
        {(isLoading || roastData) && (
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="relative z-10 px-4 pb-24"
          >
            <RoastDisplay data={roastData} isLoading={isLoading} />
          </motion.section>
        )}
      </AnimatePresence>

      {/* How it works */}
      <section className="relative z-10 px-4 py-24 bg-gradient-to-b from-transparent via-char-950/50 to-transparent">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-center mb-16"
          >
            How We <span className="fire-text">Destroy</span> Your Landing Page
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Paste Your URL',
                description: 'Drop your landing page URL and watch the flames ignite.',
                icon: '🔗'
              },
              {
                step: '02',
                title: 'AI Analyzes Everything',
                description: 'We scan your headlines, copy, design, CTAs, and more.',
                icon: '🔍'
              },
              {
                step: '03',
                title: 'Get Brutally Roasted',
                description: 'Receive savage feedback that actually helps you improve.',
                icon: '🔥'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="card-charred p-8 text-center group hover:border-flame-500/50 transition-colors"
              >
                <div className="text-5xl mb-4 group-hover:animate-flame-flicker">{item.icon}</div>
                <div className="text-flame-500 font-mono text-sm mb-2">{item.step}</div>
                <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-char-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we roast */}
      <section className="relative z-10 px-4 py-24">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-center mb-6"
          >
            Nothing Escapes <span className="fire-text">The Flames</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-char-400 text-center max-w-2xl mx-auto mb-16"
          >
            Our AI examines every aspect of your landing page that affects conversion.
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Headlines', icon: '📰', color: 'from-yellow-500/20' },
              { label: 'Value Proposition', icon: '💎', color: 'from-blue-500/20' },
              { label: 'Call to Action', icon: '🎯', color: 'from-green-500/20' },
              { label: 'Social Proof', icon: '⭐', color: 'from-purple-500/20' },
              { label: 'Visual Design', icon: '🎨', color: 'from-pink-500/20' },
              { label: 'Copy & Tone', icon: '✍️', color: 'from-orange-500/20' },
              { label: 'Trust Signals', icon: '🛡️', color: 'from-cyan-500/20' },
              { label: 'Mobile Experience', icon: '📱', color: 'from-red-500/20' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-xl bg-gradient-to-br ${item.color} to-transparent border border-char-800 hover:border-char-600 transition-colors`}
              >
                <span className="text-2xl mr-3">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* Recent Roasts */}
      <RecentRoasts />

      {/* CTA Section */}
      <section className="relative z-10 px-4 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-charred p-12 ember-glow"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Ready to Get <span className="fire-text">Roasted?</span>
            </h2>
            <p className="text-char-400 text-lg mb-8">
              Join thousands of founders who've improved their conversions after facing the flames.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-fire text-lg px-8 py-4"
            >
              <span>🔥 Roast My Landing Page</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
