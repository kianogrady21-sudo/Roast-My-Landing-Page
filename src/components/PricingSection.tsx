'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: 'Free',
      price: 0,
      description: 'One roast to see if you can handle it',
      features: [
        '1 free roast',
        'Basic score breakdown',
        'Share your roast',
        'General suggestions',
      ],
      cta: 'Get Roasted Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: isAnnual ? 79 : 9,
      period: isAnnual ? '/year' : '/one-time',
      description: 'For founders who actually want to improve',
      features: [
        'Unlimited roasts',
        'Detailed category breakdowns',
        'AI-powered rewrite suggestions',
        'Before/after comparisons',
        'Priority analysis',
        'Export PDF reports',
      ],
      cta: '🔥 Get Pro Access',
      popular: true,
    },
    {
      name: 'Agency',
      price: isAnnual ? 299 : 39,
      period: isAnnual ? '/year' : '/month',
      description: 'For agencies roasting client pages',
      features: [
        'Everything in Pro',
        'White-label reports',
        'Team access (5 seats)',
        'API access',
        'Custom branding',
        'Slack integration',
        'Priority support',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="relative z-10 px-4 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Simple <span className="fire-text">Pricing</span>
          </h2>
          <p className="text-char-400 max-w-xl mx-auto">
            Start free, upgrade when you're ready for unlimited roasts.
          </p>

          {/* Annual toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-char-500'}`}>One-time</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-8 rounded-full transition-colors ${isAnnual ? 'bg-flame-500' : 'bg-char-700'}`}
            >
              <motion.div
                className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full"
                animate={{ x: isAnnual ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm ${isAnnual ? 'text-white' : 'text-char-500'}`}>
              Annual <span className="text-green-400 text-xs">(Save 27%)</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                card-charred p-8 relative
                ${plan.popular ? 'border-flame-500 ember-glow' : ''}
              `}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-flame-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-display text-5xl font-black">
                    {plan.price === 0 ? 'Free' : `$${plan.price}`}
                  </span>
                  {plan.period && (
                    <span className="text-char-500">{plan.period}</span>
                  )}
                </div>
                <p className="text-char-400 text-sm mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-flame-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-char-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`
                  w-full py-4 rounded-xl font-display font-bold transition-all
                  ${plan.popular 
                    ? 'btn-fire' 
                    : 'bg-char-800 hover:bg-char-700 text-white'
                  }
                `}
              >
                <span>{plan.cta}</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Money back guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-char-900/50 border border-char-800">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-char-300 text-sm">30-day money-back guarantee. No questions asked.</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
