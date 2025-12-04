"use client";

import ProductGrid from "@/components/ProductGrid";

const featuredProducts = [
  {
    _id: "1",
    title: "Wireless Headphones",
    price: 99.99,
    image: "/images/headphones.jpg", // Use public folder images
  },
  {
    _id: "2",
    title: "Smart Watch",
    price: 149.99,
    image: "/images/smartwatch.jpg",
  },
  {
    _id: "3",
    title: "Bluetooth Speaker",
    price: 79.99,
    image: "/images/speaker.jpg",
  },
  {
    _id: "4",
    title: "Gaming Mouse",
    price: 49.99,
    image: "/images/mouse.jpg",
  },
];

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Featured Products</h1>
      <ProductGrid products={featuredProducts} />
    </div>
  );
}
