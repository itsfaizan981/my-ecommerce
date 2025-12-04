import stripe from '@/lib/stripe';
import connectDB from '@/lib/mongoose';
import Order from '@/models/Order';
import Product from '@/models/Product';


export async function POST(req) {
await connectDB();
const { items, userId, successUrl, cancelUrl } = await req.json();
const line_items = [];
let total = 0;
for (const it of items) {
const p = await Product.findById(it.productId);
const price = Math.round(p.price * 100);
total += p.price * it.qty;
line_items.push({ price_data: { currency: 'usd', product_data: { name: p.title }, unit_amount: price }, quantity: it.qty });
}


const session = await stripe.checkout.sessions.create({
payment_method_types: ['card'],
line_items,
mode: 'payment',
success_url: successUrl,
cancel_url: cancelUrl,
});


// Create pending order
const order = await Order.create({ user: userId, items: items.map(it => ({ product: it.productId, qty: it.qty, price: it.price })), total, status: 'pending', paymentIntentId: session.payment_intent || session.id });


return new Response(JSON.stringify({ url: session.url }), { status: 200 });
}