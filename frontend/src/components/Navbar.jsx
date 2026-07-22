import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar({ dark, setDark }) {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const itemCount = cart.items?.reduce((s, i) => s + i.quantity, 0) || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products${query ? `?search=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="font-display text-2xl font-800 text-brand-700 dark:text-brand-400 whitespace-nowrap">
          Shop<span className="text-accent-500">Verse</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products, brands and more..."
            className="input rounded-r-none"
          />
          <button className="btn-primary rounded-l-none">Search</button>
        </form>

        <div className="flex items-center gap-3 ml-auto">
          <button
            onClick={() => setDark(!dark)}
            className="btn-outline !px-3 !py-2"
            title="Toggle dark mode"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          <Link to="/cart" className="relative btn-outline !px-3 !py-2">
            🛒
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)} className="btn-outline">
                Hi, {user.name?.split(" ")[0] || user.name} ▾
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 card p-2 flex flex-col gap-1">
                  {isAdmin ? (
                    <Link to="/admin" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Admin Dashboard</Link>
                  ) : (
                    <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">My Dashboard</Link>
                  )}
                  <button
                    onClick={() => { logout(); setMenuOpen(false); navigate("/"); }}
                    className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-red-500"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
      <form onSubmit={handleSearch} className="md:hidden px-4 pb-3 flex">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="input rounded-r-none" />
        <button className="btn-primary rounded-l-none">Go</button>
      </form>
    </header>
  );
}
