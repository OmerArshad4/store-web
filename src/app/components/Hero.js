export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521335629791-ce4aec67dd47')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Premium Fashion <br /> For Modern You
        </h1>
        <p className="mt-4 text-lg opacity-90">
          Discover elegant clothing designed for Pakistan
        </p>
        <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-medium hover:scale-105 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
