"use client";

import { useState } from "react";

export default function ShopFilters() {
  const [category, setCategory] = useState("all");

  return (
    <div className="border rounded-2xl p-6 h-fit">
      <h2 className="text-lg font-medium mb-6">Filters</h2>

      <div className="space-y-3">
        {["all", "women", "men", "kids"].map((cat) => (
          <label
            key={cat}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="category"
              checked={category === cat}
              onChange={() => setCategory(cat)}
            />
            <span className="capitalize">{cat}</span>
          </label>
        ))}
      </div>

      <button className="mt-6 w-full rounded-full border py-2 hover:bg-black hover:text-white transition">
        Apply Filters
      </button>
    </div>
  );
}
