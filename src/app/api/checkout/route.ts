import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(request: NextRequest) {
  try {
    const { priceId, mode = 'payment' } = await request.json()

    const prices: Record<string, { amount: number; name: string }> = {
      'pro_onetime': { amount: 900, name: 'Pro Access - One Time' },
      'pro_annual': { amount: 7900, name: 'Pro Access - Annual' },
      'agency_monthly': { amount: 3900, name: 'Agency - Monthly' },
      'agency_annual': { amount: 29900, name: 'Agency - Annual' },
    }

    const selectedPrice = prices[priceId]
    if (!selectedPrice) {
      return NextResponse.json({ error: 'Invalid price ID' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: selectedPrice.name,
              description: 'Roast My Landing Page - Unlimited brutal feedback for your landing pages',
            },
            unit_amount: selectedPrice.amount,
            recurring: mode === 'subscription' ? { interval: priceId.includes('annual') ? 'year' : 'month' } : undefined,
          },
          quantity: 1,
        },
      ],
      mode: mode === 'subscription' ? 'subscription' : 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/#pricing`,
      metadata: {
        priceId,
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
