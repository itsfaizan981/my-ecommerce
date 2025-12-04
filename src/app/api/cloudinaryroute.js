import cloudinary from '@/lib/cloudinary';


export async function POST(req) {
const { file } = await req.json(); // expects base64 or client-uploaded file URL
// For security, only admin should call this route — add auth check in production
const res = await cloudinary.uploader.upload(file, { folder: 'ecommerce' });
return new Response(JSON.stringify(res), { status: 200 });
}