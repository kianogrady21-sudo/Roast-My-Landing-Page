import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cabinet)', 'system-ui', 'sans-serif'],
        body: ['var(--font-satoshi)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        flame: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        char: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      animation: {
        'flame-flicker': 'flicker 0.5s ease-in-out infinite alternate',
        'smoke-rise': 'smoke 3s ease-out infinite',
        'burn-in': 'burnIn 0.8s ease-out forwards',
        'char-reveal': 'charReveal 0.6s ease-out forwards',
        'heat-wave': 'heatWave 2s ease-in-out infinite',
        'ember-float': 'emberFloat 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'typewriter': 'typewriter 2s steps(40) forwards',
      },
      keyframes: {
        flicker: {
          '0%': { opacity: '1', filter: 'brightness(1)' },
          '100%': { opacity: '0.8', filter: 'brightness(1.2)' },
        },
        smoke: {
          '0%': { opacity: '0.8', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-50px) scale(1.5)' },
        },
        burnIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)', filter: 'blur(10px)' },
          '50%': { filter: 'blur(0) brightness(1.5)' },
          '100%': { opacity: '1', transform: 'scale(1)', filter: 'blur(0) brightness(1)' },
        },
        charReveal: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heatWave: {
          '0%, 100%': { transform: 'translateX(-2px) skewX(-1deg)' },
          '50%': { transform: 'translateX(2px) skewX(1deg)' },
        },
        emberFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.8' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)', opacity: '0.4' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(249, 115, 22, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(249, 115, 22, 0.6)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'fire-gradient': 'linear-gradient(180deg, #f97316 0%, #dc2626 50%, #7c2d12 100%)',
        'ember-gradient': 'radial-gradient(ellipse at center, #f97316 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}

export default config
