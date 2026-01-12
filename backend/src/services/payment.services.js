import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET);
export const createCheckout = async (email)=>{
const session = await stripe.checkout.sessions.create({
payment_method_types:['card'],
mode:'subscription',
line_items:[{ price:'price_xxx', quantity:1 }],
customer_email: email,
success_url:'https://yourapp.com/success',
cancel_url:'https://yourapp.com/cancel'
});
return session.url;
};