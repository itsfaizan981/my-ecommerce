import { getProductById } from "@/lib/products";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductPage({ params }) {
  const product = await getProductById(params.id);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <img
        src={
          product.image ||
          "https://images.unsplash.com/photo-1580894908361-45e8b8fa4dc6?auto=format&fit=crop&w=600&q=80"
        }
        alt={product.title}
        className="rounded-xl w-full"
      />
      <div>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-xl mt-2">${product.price}</p>
        <p className="mt-4 text-gray-600">{product.description}</p>

        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
