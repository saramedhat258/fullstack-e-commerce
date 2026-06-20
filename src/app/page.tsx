import Link from "next/link";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>LuxeShop — Premium Products</title>
        <meta name="description" content="Discover curated premium products" />
      </Head>

      {/* Hero */}
      <section className="bg-ink text-cream overflow-hidden relative">
        <div className="absolute top-10 right-20 w-96 h-96 rounded-full bg-brand blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-gold blur-3xl opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 relative">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-brand mb-4">
              ✦ New Collection {new Date().getFullYear()}
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-none mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
              Shop the<br /><span className="text-brand">Finest</span><br />Products
            </h1>
            <p className="text-muted text-lg mb-10 leading-relaxed">
              Browse 194+ curated products across 4 categories.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand text-white font-semibold hover:bg-brand-light transition-colors duration-200">
                Shop Now →
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-cream font-semibold hover:bg-white/10 transition-colors duration-200">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand text-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Products", value: '194+'},
              { label: "Categories", value: '4' },
              { label: "Brands", value: "50+" },
              { label: "Happy Customers", value: "10k+" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div className="text-3xl font-black" style={{ fontFamily: "Syne, sans-serif" }}>{value}</div>
                <div className="text-sm text-white/70 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black text-ink mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
            Ready to find your next favourite product?
          </h2>
          <p className="text-muted mb-8">Explore our full catalogue and filter by brand or category.</p>
          <Link href="/products" className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-ink text-cream font-semibold hover:bg-brand transition-colors duration-200 text-lg">
            Browse All Products →
          </Link>
        </div>
      </section>
    </>
  );
}
