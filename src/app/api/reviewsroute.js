import connectDB from '@/lib/mongoose';
import Review from '@/models/Review';


export async function POST(req) {
await connectDB();
const body = await req.json();
const r = await Review.create(body);
return new Response(JSON.stringify(r), { status: 201 });
}


export async function GET(req) {
await connectDB();
const url = new URL(req.url);
const productId = url.searchParams.get('productId');
const filter = {};
if (productId) filter.product = productId;
const reviews = await Review.find(filter).sort({ createdAt: -1 }).lean();
return new Response(JSON.stringify(reviews), { status: 200 });
}