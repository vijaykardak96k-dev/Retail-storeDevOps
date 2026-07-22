import { Link } from "react-router-dom";
import StarRating from "./StarRating";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const discounted = product.price * (1 - (product.discountPercentage || 0) / 100);

  return (
    <div className="card overflow-hidden group flex flex-col">
      <Link to={`/products/${product._id}`} className="block overflow-hidden aspect-square bg-slate-100 dark:bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <span className="text-xs uppercase tracking-wide text-brand-600 dark:text-brand-400 font-semibold">{product.brand}</span>
        <Link to={`/products/${product._id}`} className="font-medium leading-snug line-clamp-2 hover:text-brand-600 dark:hover:text-brand-400">
          {product.name}
        </Link>
        <StarRating value={product.ratings || 0} />
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-lg font-bold">₹{Math.round(discounted).toLocaleString("en-IN")}</span>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-sm text-slate-400 line-through">₹{product.price.toLocaleString("en-IN")}</span>
              <span className="text-xs text-emerald-600 font-semibold">{product.discountPercentage}% off</span>
            </>
          )}
        </div>
        {product.stock === 0 ? (
          <span className="text-xs text-red-500 font-medium mt-1">Out of stock</span>
        ) : (
          <button onClick={() => addItem(product)} className="btn-primary mt-2 w-full !py-2 text-sm">
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
