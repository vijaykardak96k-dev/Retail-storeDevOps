import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as productsApi from "../api/products";
import ProductCard from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/Skeleton";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [popular, recent, cats] = await Promise.all([
        productsApi.getProducts({ sort: "rating", limit: 8 }),
        productsApi.getProducts({ sort: "newest", limit: 8 }),
        productsApi.getCategories(),
      ]);
      setFeatured(popular.items);
      setNewArrivals(recent.items);
      setCategories(cats);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-white/15 px-3 py-1 rounded-full text-sm font-medium mb-4">Today's Deals — up to 30% off</span>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Everything you need, <span className="text-accent-500">delivered fast.</span>
            </h1>
            <p className="text-brand-100 text-lg mb-6 max-w-md">
              Electronics, fashion, groceries, home essentials and more — all in one place, at prices that make sense.
            </p>
            <Link to="/products" className="btn-accent inline-block">Shop Now →</Link>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-4">
            {["electronics-hero", "fashion-hero", "home-hero", "beauty-hero"].map((seed) => (
              <img key={seed} src={`https://picsum.photos/seed/${seed}/300/300`} className="rounded-2xl shadow-card w-full h-40 object-cover" alt="" />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="card flex flex-col items-center gap-2 p-4 text-center hover:-translate-y-1"
            >
              <img src={`https://picsum.photos/seed/${cat.slug}/120/120`} className="w-16 h-16 rounded-full object-cover" alt="" />
              <span className="font-medium text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Today's Deals / Featured */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold">Today's Deals</h2>
          <Link to="/products?sort=rating" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featured.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold">New Arrivals</h2>
          <Link to="/products?sort=newest" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : newArrivals.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-14 text-center">
          <h2 className="font-display text-2xl font-bold mb-2">Get exclusive deals in your inbox</h2>
          <p className="text-slate-400 mb-6">Subscribe and be the first to know about new arrivals and offers.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex max-w-md mx-auto">
            <input placeholder="you@example.com" className="input rounded-r-none text-slate-800" />
            <button className="btn-accent rounded-l-none">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
