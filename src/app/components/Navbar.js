"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          Zenvy
        </Link>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link
          href="/cart"
          className="rounded-full border px-4 py-2 text-sm hover:bg-black hover:text-white transition"
        >
          Cart ({count})
        </Link>
      </div>
    </header>
  );
}
