"use client";
import { products } from "@/app/components/dummyProducts";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function ProductDetailPage({ params }) {
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(params.id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Link href="/shop" className="text-blue-600 underline mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="rounded-3xl overflow-hidden border">
          <img src={product.image} alt={product.name} className="w-full h-130 object-cover" />
        </div>

        <div>
          <h1 className="text-4xl font-semibold">{product.name}</h1>
          <p className="mt-4 text-2xl">PKR {product.price}</p>

          <div className="mt-10 flex gap-4">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 rounded-full bg-black text-white py-3"
            >
              Add to Cart
            </button>
            <Link
              href="/cart"
              className="flex-1 text-center rounded-full border py-3 hover:bg-black hover:text-white transition"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
