const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1520974735194-3a3d9d02f8d0",
  },
  {
    name: "Kids",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
  },
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-semibold mb-10">Shop By Category</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="group relative h-72 rounded-2xl overflow-hidden"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-6">
              <h3 className="text-white text-2xl font-semibold">{cat.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
