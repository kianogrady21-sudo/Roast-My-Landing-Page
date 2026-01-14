import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import * as cheerio from 'cheerio'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

async function fetchPageContent(url: string) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    })
    
    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.status}`)
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    $('script, style, noscript, iframe, svg, path').remove()

    const title = $('title').text().trim()
    const metaDescription = $('meta[name="description"]').attr('content') || ''
    const h1s = $('h1').map((_, el) => $(el).text().trim()).get()
    const h2s = $('h2').map((_, el) => $(el).text().trim()).get().slice(0, 10)
    const h3s = $('h3').map((_, el) => $(el).text().trim()).get().slice(0, 10)
    
    const buttons = $('button, a.btn, a.button, [role="button"], .cta')
      .map((_, el) => $(el).text().trim())
      .get()
      .filter(t => t.length > 0 && t.length < 50)
      .slice(0, 10)

    const paragraphs = $('p')
      .map((_, el) => $(el).text().trim())
      .get()
      .filter(t => t.length > 20)
      .slice(0, 15)

    const hasPricing = $('[class*="pricing"], [class*="price"], [id*="pricing"]').length > 0
    const hasTestimonials = $('[class*="testimonial"], [class*="review"], blockquote').length > 0
    const hasSocialProof = $('[class*="logo"], [class*="client"], [class*="partner"]').length > 0
    const hasFAQ = $('[class*="faq"], [id*="faq"]').length > 0
    const hasVideo = $('video, iframe[src*="youtube"], iframe[src*="vimeo"]').length > 0
    const formCount = $('form').length
    const imageCount = $('img').length

    const heroSection = $('[class*="hero"], header, [class*="banner"]').first()
    const heroText = heroSection.length ? heroSection.text().trim().slice(0, 500) : ''

    return {
      title,
      metaDescription,
      h1s,
      h2s,
      h3s,
      buttons,
      paragraphs,
      heroText,
      hasPricing,
      hasTestimonials,
      hasSocialProof,
      hasFAQ,
      hasVideo,
      formCount,
      imageCount,
    }
  } catch (error: any) {
    throw new Error(`Failed to analyze page: ${error.message}`)
  }
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    let validUrl: URL
    try {
      validUrl = new URL(url)
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
    }

    const pageContent = await fetchPageContent(validUrl.toString())

    const analysisPrompt = `You are a brutally honest, hilariously savage landing page critic. Your job is to roast landing pages while providing genuinely useful feedback. Be funny, be mean, but be helpful.

Analyze this landing page:

URL: ${url}
Title: ${pageContent.title}
Meta Description: ${pageContent.metaDescription}

Headlines (H1s): ${pageContent.h1s.join(' | ') || 'None found'}
Subheadings (H2s): ${pageContent.h2s.join(' | ') || 'None found'}

CTA Buttons: ${pageContent.buttons.join(' | ') || 'None found'}

Key paragraphs:
${pageContent.paragraphs.slice(0, 5).join('\n')}

Hero section: ${pageContent.heroText.slice(0, 300)}

Elements detected:
- Pricing: ${pageContent.hasPricing}
- Testimonials: ${pageContent.hasTestimonials}
- Social proof: ${pageContent.hasSocialProof}
- FAQ: ${pageContent.hasFAQ}
- Video: ${pageContent.hasVideo}
- Forms: ${pageContent.formCount}
- Images: ${pageContent.imageCount}

Respond with ONLY valid JSON in this exact format:
{
  "overallScore": <number 0-100>,
  "roastSummary": "<2-3 sentences summarizing quality - brutally honest but constructive>",
  "oneLineBurn": "<One devastating witty one-liner roast, shareable on Twitter, max 200 chars>",
  "categories": [
    {
      "name": "Headline & Value Prop",
      "score": <0-100>,
      "roast": "<2-3 sentences roasting this aspect>",
      "suggestions": ["<actionable fix 1>", "<actionable fix 2>"]
    },
    {
      "name": "Call to Action",
      "score": <0-100>,
      "roast": "<2-3 sentences roasting CTAs>",
      "suggestions": ["<fix 1>", "<fix 2>"]
    },
    {
      "name": "Social Proof & Trust",
      "score": <0-100>,
      "roast": "<2-3 sentences>",
      "suggestions": ["<fix 1>", "<fix 2>"]
    },
    {
      "name": "Copy & Messaging",
      "score": <0-100>,
      "roast": "<2-3 sentences>",
      "suggestions": ["<fix 1>", "<fix 2>"]
    },
    {
      "name": "Design & UX",
      "score": <0-100>,
      "roast": "<2-3 sentences based on structure analysis>",
      "suggestions": ["<fix 1>", "<fix 2>"]
    },
    {
      "name": "Conversion Elements",
      "score": <0-100>,
      "roast": "<2-3 sentences on forms, pricing, FAQ presence>",
      "suggestions": ["<fix 1>", "<fix 2>"]
    }
  ],
  "shareableRoast": "<A funny 2-sentence roast summary perfect for sharing on Twitter, include the score>"
}

Be savage but helpful. Low scores for genuinely bad elements. High scores only if truly impressive.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a brutally honest landing page critic. Respond only with valid JSON, no markdown formatting.'
        },
        {
          role: 'user',
          content: analysisPrompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000,
    })

    const responseText = completion.choices[0]?.message?.content || ''
    
    // Parse the JSON response
    let roastData
    try {
      // Remove any markdown code blocks if present
      const cleanedResponse = responseText.replace(/```json\n?|\n?```/g, '').trim()
      roastData = JSON.parse(cleanedResponse)
    } catch (parseError) {
      console.error('Failed to parse GPT response:', responseText)
      return NextResponse.json({ 
        error: 'Failed to generate roast. Please try again.' 
      }, { status: 500 })
    }

    return NextResponse.json({
      url,
      ...roastData,
    })

  } catch (error: any) {
    console.error('Roast API error:', error)
    return NextResponse.json({ 
      error: error.message || 'Failed to roast landing page' 
    }, { status: 500 })
  }
}
