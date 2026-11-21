
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <nav className="flex justify-between items-center px-8 py-5 shadow">
        <h1 className="text-2xl font-bold text-blue-600">
          Travel Explorer
        </h1>

        <div className="flex gap-6">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section
        id="home"
        className="bg-blue-100 text-center py-24 px-6"
      >
        <h2 className="text-5xl font-bold text-blue-900">
          Explore The World
        </h2>

        <p className="mt-5 text-lg text-gray-700">
          Discover beautiful places and create unforgettable memories.
        </p>

        <a
          href="#destinations"
          className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg"
        >
          Explore Now
        </a>
      </section>

      <section id="destinations" className="py-16 px-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Destinations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold">Manali</h3>
            <p className="mt-3 text-gray-600">
              Enjoy beautiful mountains and snowfall.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold">Goa</h3>
            <p className="mt-3 text-gray-600">
              Relax on beautiful beaches.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="text-xl font-bold">Kerala</h3>
            <p className="mt-3 text-gray-600">
              Explore nature and peaceful backwaters.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="bg-gray-100 text-center py-12 px-6">
        <h2 className="text-3xl font-bold">About Us</h2>
        <p className="mt-4 text-gray-700">
          Travel Explorer helps you discover amazing destinations.
        </p>
      </section>

      <footer className="bg-blue-900 text-white text-center py-6">
        <p>© 2026 Travel Explorer | All Rights Reserved</p>
      </footer>
    </main>
  );
}
