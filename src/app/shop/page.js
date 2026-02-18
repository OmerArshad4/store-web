import ShopFilters from "@/app/components/shop/ShopFilters";
import ProductGrid from "@/app/components/shop/ProductGrid";

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold mb-10">Shop</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Filters */}
        <ShopFilters />

        {/* Products */}
        <ProductGrid />
      </div>
    </div>
  );
}
