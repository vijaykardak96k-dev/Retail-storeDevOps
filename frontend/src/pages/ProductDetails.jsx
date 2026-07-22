import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import * as productsApi from "../api/products";
import StarRating from "../components/StarRating";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const { addItem } = useCart();
  const { user } = useAuth();

  const load = () => {
    productsApi.getProduct(id).then(setProduct);
    productsApi.getRelated(id).then(setRelated);
  };

  useEffect(() => { load(); window.scrollTo(0, 0); }, [id]);

  if (!product) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">Loading product...</div>;

  const discounted = product.price * (1 - (product.discountPercentage || 0) / 100);
  const images = [product.image, ...(product.images || [])];

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please log in to leave a review");
    await productsApi.addReview(id, { ...reviewForm, userName: user.name });
    toast.success("Review submitted!");
    setReviewForm({ rating: 5, comment: "" });
    load();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="aspect-square rounded-xl2 overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
            <img src={images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-2">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${i === activeImage ? "border-brand-600" : "border-transparent"}`}>
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-sm uppercase tracking-wide text-brand-600 dark:text-brand-400 font-semibold">{product.brand}</span>
          <h1 className="font-display text-3xl font-bold mt-1 mb-2">{product.name}</h1>
          <StarRating value={product.ratings} size="text-base" />
          <span className="text-slate-500 text-sm ml-2">({product.numReviews} reviews)</span>

          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-bold">₹{Math.round(discounted).toLocaleString("en-IN")}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className="text-lg text-slate-400 line-through">₹{product.price.toLocaleString("en-IN")}</span>
                <span className="text-emerald-600 font-semibold">{product.discountPercentage}% off</span>
              </>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">{product.description}</p>

          <p className="mt-3 text-sm">
            {product.stock > 0 ? (
              <span className="text-emerald-600 font-medium">In Stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </p>

          <div className="flex items-center gap-3 mt-6">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
              className="input !w-20 text-center"
            />
            <button disabled={product.stock === 0} onClick={() => addItem(product, qty)} className="btn-primary flex-1">Add to Cart</button>
            <Link to="/checkout" onClick={() => addItem(product, qty)} className="btn-accent flex-1 text-center">Buy Now</Link>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16">
        <h2 className="font-display text-xl font-bold mb-4">Ratings & Reviews</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {product.reviews?.length ? (
              [...product.reviews].reverse().map((r, i) => (
                <div key={i} className="card p-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium">{r.userName}</span>
                    <StarRating value={r.rating} />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{r.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-sm">No reviews yet. Be the first to review this product.</p>
            )}
          </div>
          <form onSubmit={submitReview} className="card p-5 h-fit">
            <h3 className="font-semibold mb-3">Write a review</h3>
            <label className="block text-sm mb-1">Rating</label>
            <select value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })} className="input mb-3">
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>)}
            </select>
            <label className="block text-sm mb-1">Comment</label>
            <textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} className="input mb-3" rows="3" required />
            <button className="btn-primary w-full">Submit Review</button>
          </form>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
