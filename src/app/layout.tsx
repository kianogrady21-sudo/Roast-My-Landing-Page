import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roast My Landing Page | Get Your Website Brutally Roasted by AI',
  description: 'Submit your landing page and get a brutally honest, hilariously savage AI roast. Find out why your conversion rate sucks (and how to fix it).',
  keywords: ['landing page review', 'website roast', 'conversion optimization', 'AI feedback', 'landing page critique'],
  authors: [{ name: 'Roast My Landing Page' }],
  openGraph: {
    title: 'Roast My Landing Page | Get Your Website Brutally Roasted',
    description: 'Submit your landing page and get a brutally honest, hilariously savage AI roast.',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roast My Landing Page',
    description: 'Get your landing page brutally roasted by AI 🔥',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-char-950 text-white antialiased">
        {children}
      </body>
    </html>
  )
}
