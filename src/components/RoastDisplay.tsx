'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'

interface RoastData {
  url: string
  screenshot?: string
  overallScore: number
  roastSummary: string
  categories: {
    name: string
    score: number
    roast: string
    suggestions: string[]
  }[]
  oneLineBurn: string
  shareableRoast: string
}

interface RoastDisplayProps {
  data: RoastData | null
  isLoading: boolean
}

const severityClass = (score: number) => {
  if (score >= 80) return 'severity-mild'
  if (score >= 60) return 'severity-medium'
  if (score >= 40) return 'severity-harsh'
  return 'severity-brutal'
}

const scoreColor = (score: number) => {
  if (score >= 80) return 'text-green-400'
  if (score >= 60) return 'text-yellow-400'
  if (score >= 40) return 'text-orange-400'
  return 'text-red-400'
}

const scoreEmoji = (score: number) => {
  if (score >= 80) return '🌟'
  if (score >= 60) return '😐'
  if (score >= 40) return '😬'
  return '💀'
}

export function RoastDisplay({ data, isLoading }: RoastDisplayProps) {
  const [copied, setCopied] = useState(false)
  const [showFullRoast, setShowFullRoast] = useState(false)

  // Trigger confetti for good scores
  useEffect(() => {
    if (data && data.overallScore >= 80) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f97316', '#fbbf24', '#22c55e']
      })
    }
  }, [data])

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card-charred p-8">
          {/* Loading header */}
          <div className="flex items-center gap-4 mb-8">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-5xl"
            >
              🔥
            </motion.div>
            <div>
              <h3 className="font-display text-2xl font-bold">Analyzing your landing page...</h3>
              <p className="text-char-400">This usually takes about 20-30 seconds</p>
            </div>
          </div>

          {/* Loading steps */}
          <div className="space-y-4">
            {[
              'Capturing screenshot...',
              'Scanning headlines and copy...',
              'Evaluating design choices...',
              'Analyzing conversion elements...',
              'Generating brutal feedback...'
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.5 }}
                className="flex items-center gap-3"
              >
                <motion.div
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                  className="w-2 h-2 rounded-full bg-flame-500"
                />
                <span className="text-char-300">{step}</span>
              </motion.div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="mt-8">
            <div className="roast-meter">
              <motion.div
                className="roast-meter-fill"
                initial={{ width: '0%' }}
                animate={{ width: '90%' }}
                transition={{ duration: 25, ease: 'linear' }}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) return null

  const handleCopyRoast = () => {
    navigator.clipboard.writeText(data.shareableRoast)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    const text = encodeURIComponent(`${data.shareableRoast}\n\nGet your landing page roasted: `)
    const url = encodeURIComponent(window.location.href)
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Main score card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-charred p-8 ember-glow"
      >
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Score circle */}
          <div className="relative">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="#262626"
                strokeWidth="12"
                fill="none"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                stroke={data.overallScore >= 60 ? '#22c55e' : data.overallScore >= 40 ? '#f97316' : '#dc2626'}
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={440}
                initial={{ strokeDashoffset: 440 }}
                animate={{ strokeDashoffset: 440 - (440 * data.overallScore / 100) }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl">{scoreEmoji(data.overallScore)}</span>
              <span className={`font-display text-4xl font-black ${scoreColor(data.overallScore)}`}>
                {data.overallScore}
              </span>
              <span className="text-char-500 text-sm">/ 100</span>
            </div>
          </div>

          {/* Summary */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display text-3xl font-bold mb-4">
              {data.overallScore >= 80 ? "Not Bad! 🎉" : 
               data.overallScore >= 60 ? "Needs Work 😅" :
               data.overallScore >= 40 ? "Yikes... 😬" : 
               "Oh No... 💀"}
            </h3>
            <p className="text-xl text-char-300 mb-4">{data.roastSummary}</p>
            <p className="text-2xl font-display font-bold fire-text">"{data.oneLineBurn}"</p>
          </div>
        </div>
      </motion.div>

      {/* Category breakdowns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 gap-4"
      >
        {data.categories.map((category, index) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className={`card-charred p-6 ${severityClass(category.score)}`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display font-bold text-lg">{category.name}</h4>
              <span className={`font-mono font-bold ${scoreColor(category.score)}`}>
                {category.score}/100
              </span>
            </div>
            
            <p className="text-char-300 mb-4">{category.roast}</p>
            
            {/* Score bar */}
            <div className="roast-meter mb-4">
              <motion.div
                className="roast-meter-fill"
                initial={{ width: 0 }}
                animate={{ width: `${category.score}%` }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
              />
            </div>

            {/* Suggestions */}
            {category.suggestions.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-char-500 uppercase tracking-wider">Quick Fixes:</p>
                {category.suggestions.map((suggestion, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-flame-500 mt-0.5">→</span>
                    <span className="text-char-400">{suggestion}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Share section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card-charred p-6"
      >
        <h4 className="font-display font-bold text-lg mb-4">Share Your Roast</h4>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#1DA1F2] hover:bg-[#1a8cd8] rounded-xl font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
            Share on Twitter
          </button>
          <button
            onClick={handleCopyRoast}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-char-800 hover:bg-char-700 rounded-xl font-medium transition-colors"
          >
            {copied ? (
              <>
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Roast
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Upgrade CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card-charred p-8 text-center border-flame-500/30"
      >
        <h4 className="font-display text-2xl font-bold mb-2">Want More Roasts?</h4>
        <p className="text-char-400 mb-6">Get unlimited roasts, detailed rewrites, and priority support.</p>
        <a href="#pricing" className="btn-fire inline-flex items-center gap-2">
          <span>🔥</span>
          <span>Upgrade to Pro</span>
        </a>
      </motion.div>
    </div>
  )
}
