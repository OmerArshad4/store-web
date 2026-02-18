import { products } from "@/app/components/dummyProducts";

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-semibold mb-10">Featured Products</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="h-72 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-medium">{p.name}</h3>
              <p className="mt-1 text-sm text-gray-600">PKR {p.price}</p>
              <button className="mt-4 w-full rounded-full border py-2 hover:bg-black hover:text-white transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
