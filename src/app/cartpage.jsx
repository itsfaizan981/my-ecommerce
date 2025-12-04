"use client";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const { cart, removeFromCart, total } = useCartStore();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="flex justify-between p-4 border rounded-xl">
              <div>
                <h2 className="font-bold">{item.title}</h2>
                <p>${item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item._id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}

          <p className="text-xl font-bold">Total: ${total()}</p>
        </div>
      )}
    </div>
  );
}
