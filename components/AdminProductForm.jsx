"use client";

import { useState } from "react";

export default function AdminProductForm({ product, onSubmit }) {
  const [form, setForm] = useState({
    title: product?.title || "",
    price: product?.price || "",
    image: product?.image || "",
    description: product?.description || "",
  });

  const updateField = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <input
        type="text"
        placeholder="Product Title"
        value={form.title}
        onChange={(e) => updateField("title", e.target.value)}
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => updateField("price", e.target.value)}
        className="w-full p-2 border rounded-lg"
      />

      <input
        type="text"
        placeholder="Image URL"
        value={form.image}
        onChange={(e) => updateField("image", e.target.value)}
        className="w-full p-2 border rounded-lg"
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full p-2 border rounded-lg h-32"
      />

      <button
        type="submit"
        className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700"
      >
        Save Product
      </button>
    </form>
  );
}
