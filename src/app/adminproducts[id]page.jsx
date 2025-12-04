import EditProductForm from "@/components/admin/EditProductForm";
import { getProductById } from "@/lib/products";

export default async function EditProductPage({ params }) {
  const product = await getProductById(params.id);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Edit Product</h1>
      <EditProductForm product={product} />
    </div>
  );
}
