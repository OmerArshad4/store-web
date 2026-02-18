"use client";

import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQty } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full border px-6 py-3 hover:bg-black hover:text-white transition"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold mb-10">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Items */}
        <div className="md:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-6 border rounded-2xl p-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-28 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-500">PKR {item.price}</p>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="h-8 w-8 rounded-full border"
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="h-8 w-8 rounded-full border"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="border rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-medium mb-6">Order Summary</h2>
          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal</span>
            <span>PKR {total}</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span>Delivery</span>
            <span>PKR 200</span>
          </div>

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>PKR {total + 200}</span>
          </div>

          <button className="mt-6 w-full rounded-full bg-black text-white py-3">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
