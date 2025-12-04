import stripe from '@/lib/stripe';
import Order from '@/models/Order';
import connectDB from '@/lib/mongoose';


export async function POST(req) {
const body = await req.text();
const sig = req.headers.get('stripe-signature');
let event;
try {
event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
} catch (err) {
return new Response(`Webhook error: ${err.message}`, { status: 400 });
}
await connectDB();
if (event.type === 'checkout.session.completed') {
const session = event.data.object;
// Find order by paymentIntentId or session.id
const paymentId = session.payment_intent || session.id;
const order = await Order.findOneAndUpdate({ paymentIntentId: paymentId }, { status: 'paid' });
}
return new Response(JSON.stringify({ received: true }), { status: 200 });
}