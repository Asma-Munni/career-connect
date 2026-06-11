import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)


export const PLAN_PRICE_ID = {
    'seeker_pro' : 'price_1TgwiwFzaxfVD54veFqGMBVz',
    'seeker_premium' : 'price_1TgxWsFzaxfVD54vNhHk33Me',
}