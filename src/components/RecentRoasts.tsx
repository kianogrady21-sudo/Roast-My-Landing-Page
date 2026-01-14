'use client'

import { motion } from 'framer-motion'

const recentRoasts = [
  {
    url: 'startup-landing.io',
    score: 34,
    burn: "Your CTA button is playing hide and seek, and it's winning.",
    time: '2 min ago'
  },
  {
    url: 'saas-product.com',
    score: 67,
    burn: "Decent, but your headline sounds like it was written by a bored corporate lawyer.",
    time: '5 min ago'
  },
  {
    url: 'my-app-launch.co',
    score: 23,
    burn: "I've seen better conversion optimization on a 404 page.",
    time: '8 min ago'
  },
  {
    url: 'cool-startup.io',
    score: 78,
    burn: "Almost there! Your social proof is weaker than gas station coffee.",
    time: '12 min ago'
  },
  {
    url: 'new-product.com',
    score: 45,
    burn: "Your value prop is so vague, even ChatGPT would ask for clarification.",
    time: '15 min ago'
  },
  {
    url: 'launch-site.dev',
    score: 89,
    burn: "Okay fine, this is actually pretty good. Are you sure you need us?",
    time: '18 min ago'
  },
]

const scoreColor = (score: number) => {
  if (score >= 80) return 'text-green-400 bg-green-400/10'
  if (score >= 60) return 'text-yellow-400 bg-yellow-400/10'
  if (score >= 40) return 'text-orange-400 bg-orange-400/10'
  return 'text-red-400 bg-red-400/10'
}

export function RecentRoasts() {
  return (
    <section className="relative z-10 px-4 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Recent <span className="fire-text">Victims</span>
          </h2>
          <p className="text-char-400">See what others are getting roasted for</p>
        </motion.div>

        {/* Scrolling roasts */}
        <div className="relative">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-char-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-char-950 to-transparent z-10" />

          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: 'linear'
            }}
            className="flex gap-4"
          >
            {[...recentRoasts, ...recentRoasts].map((roast, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 card-charred p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <code className="text-char-500 text-sm truncate max-w-[180px]">
                    {roast.url}
                  </code>
                  <span className={`px-2 py-1 rounded-md text-xs font-mono font-bold ${scoreColor(roast.score)}`}>
                    {roast.score}/100
                  </span>
                </div>
                <p className="text-char-300 text-sm mb-3">"{roast.burn}"</p>
                <p className="text-char-600 text-xs">{roast.time}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '48,293', label: 'Pages Roasted', icon: '🔥' },
            { value: '4.8/5', label: 'Average Rating', icon: '⭐' },
            { value: '23%', label: 'Avg. Score Increase', icon: '📈' },
            { value: '< 30s', label: 'Analysis Time', icon: '⚡' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-char-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
