"use client";
import React from "react";
import RatingStars from "./RatingStars";

interface Product {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  price?: number;
  rating?: number;
}

interface Props {
  products: Product[];
}

export default function ProductGrid({ products }: Props) {
  return (
    <div
      className="grid gap-6 p-4"
      style={{
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(2, auto)",
      }}
    >
      {products.map((product) => (
        <div
          key={product._id}
          className="flex flex-col items-center border p-4 rounded-lg bg-white shadow hover:shadow-lg transition"
        >
          <img
            src={
              product.image ||
              "https://images.unsplash.com/photo-1580894908361-45e8b8fa4dc6?auto=format&fit=crop&w=600&q=80"
            }
            alt={product.title}
            className="w-32 h-32 object-cover rounded-lg"
          />
          <p className="mt-2 text-sm font-semibold text-center">{product.title}</p>
          <p className="mt-1 text-xs text-gray-500 text-center">
            {product.description || "No description available."}
          </p>
          {product.price !== undefined && (
            <p className="mt-1 text-sm font-bold text-green-600">${product.price}</p>
          )}
          {product.rating !== undefined && (
            <div className="mt-1">
              <RatingStars rating={product.rating} />
            </div>
          )}
          <button
            className="mt-3 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg border border-blue-700 hover:bg-blue-700 hover:border-blue-800 transition"
            onClick={() => alert(`${product.title} added to cart!`)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
