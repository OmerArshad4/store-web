import { products } from "@/app/components/dummyProducts";
import Link from "next/link";

export default function ProductGrid() {
  return (
    <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((p) => (
        <Link
          key={p.id}
          href={`/product/${p.id}`}
          className="group border rounded-2xl overflow-hidden hover:shadow-lg transition"
        >
          <img
            src={p.image}
            alt={p.name}
            className="h-72 w-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="p-4">
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-sm text-gray-600 mt-1">PKR {p.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
