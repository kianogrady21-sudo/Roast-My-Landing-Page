'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface UrlInputProps {
  onSubmit: (url: string) => void
  isLoading: boolean
}

export function UrlInput({ onSubmit, isLoading }: UrlInputProps) {
  const [url, setUrl] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (url.trim() && !isLoading) {
      // Add https:// if not present
      let processedUrl = url.trim()
      if (!processedUrl.startsWith('http://') && !processedUrl.startsWith('https://')) {
        processedUrl = 'https://' + processedUrl
      }
      onSubmit(processedUrl)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div 
        className={`
          relative flex items-center gap-2 p-2 rounded-2xl
          bg-char-900/80 backdrop-blur-sm border-2 transition-all duration-300
          ${isFocused ? 'border-flame-500 shadow-lg shadow-flame-500/20' : 'border-char-700 hover:border-char-600'}
        `}
      >
        {/* URL icon */}
        <div className="pl-4 text-char-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>

        {/* Input */}
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="https://your-landing-page.com"
          className="flex-1 bg-transparent text-white text-lg py-3 px-2 outline-none placeholder:text-char-600 font-mono"
          disabled={isLoading}
        />

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={!url.trim() || isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            relative px-6 py-3 rounded-xl font-display font-bold text-lg
            transition-all duration-300 overflow-hidden
            ${!url.trim() || isLoading
              ? 'bg-char-800 text-char-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-flame-500 to-flame-600 text-white hover:from-flame-400 hover:to-flame-500'
            }
          `}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
              <span>Roasting...</span>
            </div>
          ) : (
            <span className="flex items-center gap-2">
              <span>🔥</span>
              <span>Roast It</span>
            </span>
          )}

          {/* Fire particle effect on hover */}
          {!isLoading && url.trim() && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-flame-400/0 via-flame-400/0 to-flame-400/20"
              initial={{ y: '100%' }}
              whileHover={{ y: '0%' }}
              transition={{ duration: 0.3 }}
            />
          )}
        </motion.button>
      </div>

      {/* Helper text */}
      <p className="text-center text-char-500 text-sm mt-4">
        Paste any landing page URL. We'll analyze it in seconds.
      </p>
    </form>
  )
}
