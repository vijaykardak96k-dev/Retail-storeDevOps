import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-3">ShopVerse</h3>
          <p className="text-sm text-slate-400">Your one-stop shop for electronics, fashion, home essentials and more — at prices that make sense.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products" className="hover:text-white">All Products</Link></li>
            <li><Link to="/products?sort=newest" className="hover:text-white">New Arrivals</Link></li>
            <li><Link to="/products?sort=rating" className="hover:text-white">Top Rated</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/dashboard" className="hover:text-white">My Orders</Link></li>
            <li><Link to="/dashboard" className="hover:text-white">Wishlist</Link></li>
            <li><Link to="/login" className="hover:text-white">Login / Register</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} ShopVerse. Built for learning purposes.
      </div>
    </footer>
  );
}
