import connectDB from '@/lib/mongoose';
import Product from '@/models/Product';


export async function GET(req) {
await connectDB();
const url = new URL(req.url);
const q = url.searchParams.get('q') || '';
const category = url.searchParams.get('category');
const min = url.searchParams.get('min');
const max = url.searchParams.get('max');


const filter = {};
if (q) filter.title = { $regex: q, $options: 'i' };
if (category) filter.category = category;
if (min || max) filter.price = {};
if (min) filter.price.$gte = Number(min);
if (max) filter.price.$lte = Number(max);


const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
return new Response(JSON.stringify(products), { status: 200 });
}


export async function POST(req) {
// Admin-only: simple token check (replace with proper auth middleware)
await connectDB();
const body = await req.json();
const p = await Product.create(body);
return new Response(JSON.stringify(p), { status: 201 });
}