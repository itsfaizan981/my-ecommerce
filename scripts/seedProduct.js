import mongoose from "mongoose";
import Product from "@/models/Product";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

const products = [
  {
    title: "Wireless Headphones",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1580894908361-45e8b8fa4dc6?auto=format&fit=crop&w=400&q=80",
    description: "High-quality wireless headphones for music lovers.",
    category: "Electronics",
  },
  {
    title: "Smart Watch",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1587825140503-9a34c9e9a052?auto=format&fit=crop&w=400&q=80",
    description: "Stay connected with this stylish smart watch.",
    category: "Electronics",
  },
  {
    title: "Leather Backpack",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1600185366280-0e603d826d1e?auto=format&fit=crop&w=400&q=80",
    description: "Durable leather backpack for everyday use.",
    category: "Accessories",
  },
  {
    title: "Sneakers",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1600185366266-ef5ff6c827f6?auto=format&fit=crop&w=400&q=80",
    description: "Comfortable sneakers for casual wear.",
    category: "Footwear",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected.");

    await Product.deleteMany();
    console.log("Existing products cleared.");

    await Product.insertMany(products);
    console.log("Products seeded successfully.");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
