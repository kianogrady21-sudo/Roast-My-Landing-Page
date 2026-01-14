# 🔥 Roast My Landing Page

A viral AI-powered tool that brutally roasts landing pages while providing genuinely useful conversion feedback.

![Roast My Landing Page](screenshot.png)

## Features

- **Instant Analysis**: Paste any URL and get a detailed roast in ~30 seconds
- **Brutal Honesty**: AI-generated savage feedback that's actually helpful
- **Category Breakdown**: Scores for headlines, CTAs, social proof, copy, design, and conversion elements
- **Shareable Roasts**: One-click share to Twitter with witty one-liners
- **Paid Tiers**: Stripe integration for Pro and Agency plans

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom fire/char aesthetic
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-4
- **Payments**: Stripe
- **Scraping**: Cheerio

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo>
cd roast-my-landing-page
npm install
```

### 2. Environment Variables

Create a `.env.local` file:

```env
# Required - OpenAI API Key
OPENAI_API_KEY=sk-your-openai-key

# Required - Stripe Keys
STRIPE_SECRET_KEY=sk_test_your-stripe-secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

```bash
vercel --prod
```

### Environment Variables for Production

Set these in your Vercel dashboard:
- `OPENAI_API_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_APP_URL` (your production URL)

## Stripe Setup

1. Create products in Stripe Dashboard
2. Get your API keys from Developers > API Keys
3. Set up webhook endpoint: `https://yourdomain.com/api/webhook`
4. Add webhook secret to environment variables

## Monetization Strategy

### Free Tier
- 1 free roast
- Basic score breakdown
- Shareable results

### Pro ($9 one-time or $79/year)
- Unlimited roasts
- Detailed breakdowns
- AI rewrite suggestions
- PDF export

### Agency ($39/month or $299/year)
- Everything in Pro
- White-label reports
- Team access
- API access

## Marketing Ideas

1. **Twitter/X**: Share roast results, they're inherently viral
2. **Product Hunt**: Launch with a catchy tagline
3. **Reddit**: Post in r/startups, r/entrepreneur, r/SaaS
4. **Indie Hackers**: Share the build story
5. **Hacker News**: "Show HN: I built an AI that roasts landing pages"

## Customization

### Changing the Aesthetic

Edit `tailwind.config.ts` for colors and `globals.css` for custom effects.

### Modifying the Roast Prompt

Edit `/src/app/api/roast/route.ts` to adjust the GPT prompt for different roasting styles.

### Adding More Categories

Extend the JSON structure in the API route and update `RoastDisplay.tsx`.

## License

MIT - Do whatever you want with it.

---

Built with 🔥 and brutal honesty.
