// components/Header.tsx
"use client";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import React from "react";

export default function Header() {
  const { cart } = useCartStore();

  return (
    <header className="w-full bg-white shadow-sm pt-6"> {/* added pt-6 for top spacing */}
      <div className="max-w-7xl mx-auto px-4">
        {/* Logo / Site name (centered) */}
        <div className="flex justify-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Next Shop
          </Link>
        </div>

        {/* Navigation on the next line, centered */}
        <nav className="flex justify-center items-center gap-6 border-t border-gray-100 py-3">
          <Link href="/catalog" className="hover:text-blue-600 px-2">
            Catalog
          </Link>

          <Link href="/wishlist" className="hover:text-blue-600 px-2">
            Wishlist
          </Link>

          <Link href="/profile" className="hover:text-blue-600 px-2">
            Profile
          </Link>

          <Link href="/cart" className="relative inline-flex items-center px-2">
            <span aria-hidden>🛒</span>
            {cart?.length > 0 && (
              <span
                className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-2"
                aria-live="polite"
              >
                {cart.length}
              </span>
            )}
          </Link>

          {/* mobile menu icon (shows small screens) */}
          <button className="md:hidden ml-2" aria-label="Open menu">
            ☰
          </button>
        </nav>
      </div>
    </header>
  );
}
