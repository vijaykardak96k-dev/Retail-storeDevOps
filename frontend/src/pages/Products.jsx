import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import * as productsApi from "../api/products";
import ProductCard from "../components/ProductCard";
import { ProductCardSkeleton } from "../components/Skeleton";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = parseInt(searchParams.get("page") || "1");
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  useEffect(() => {
    productsApi.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    productsApi
      .getProducts({ search, category, sort, page, limit: 12, minPrice, maxPrice })
      .then((data) => {
        setItems(data.items);
        setPages(data.pages);
      })
      .finally(() => setLoading(false));
  }, [search, category, sort, page, minPrice, maxPrice]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-4 gap-8">
      {/* Filters */}
      <aside className="md:col-span-1 space-y-6">
        <div className="card p-4">
          <h3 className="font-semibold mb-3">Category</h3>
          <div className="space-y-1 text-sm">
            <button onClick={() => updateParam("category", "")} className={`block w-full text-left px-2 py-1 rounded ${!category ? "text-brand-600 font-semibold" : ""}`}>All</button>
            {categories.map((c) => (
              <button
                key={c._id}
                onClick={() => updateParam("category", c.name)}
                className={`block w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 ${category === c.name ? "text-brand-600 font-semibold" : ""}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold mb-3">Price Range</h3>
          <div className="flex gap-2">
            <input type="number" placeholder="Min" defaultValue={minPrice} onBlur={(e) => updateParam("minPrice", e.target.value)} className="input !py-1.5 text-sm" />
            <input type="number" placeholder="Max" defaultValue={maxPrice} onBlur={(e) => updateParam("maxPrice", e.target.value)} className="input !py-1.5 text-sm" />
          </div>
        </div>
      </aside>

      {/* Product grid */}
      <div className="md:col-span-3">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-xl font-bold">
            {search ? `Results for "${search}"` : category || "All Products"}
          </h1>
          <select value={sort} onChange={(e) => updateParam("sort", e.target.value)} className="input !w-auto !py-1.5 text-sm">
            <option value="newest">Newest</option>
            <option value="priceLowToHigh">Price: Low to High</option>
            <option value="priceHighToLow">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 9 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : items.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>

        {!loading && items.length === 0 && (
          <p className="text-center text-slate-500 py-16">No products found. Try a different search or filter.</p>
        )}

        {pages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => updateParam("page", String(i + 1))}
                className={`w-9 h-9 rounded-lg ${page === i + 1 ? "bg-brand-600 text-white" : "border border-slate-300 dark:border-slate-700"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
