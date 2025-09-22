import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-extrabold text-red-700">
          Breaking News & Top Stories
        </h2>
        <p className="text-lg text-gray-700">
          Stay ahead with the latest news from around the globe.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="News Reporting"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-red-700"
          priority
        />
      </div>

      {/* Categories */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-700">Politics</h3>
          <p className="mt-2 text-gray-700">Latest political updates and analysis.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-700">Sports</h3>
          <p className="mt-2 text-gray-700">Scores, highlights, and sports news.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-red-700">Technology</h3>
          <p className="mt-2 text-gray-700">Tech innovations and latest gadgets.</p>
        </div>
      </div>
    </section>
  );
}
