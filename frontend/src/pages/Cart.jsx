import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, updateItem, removeItem } = useCart();

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="font-display text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-slate-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-4">
        <h1 className="font-display text-2xl font-bold mb-2">Shopping Cart</h1>
        {cart.items.map((item) => (
          <div key={item.product} className="card p-4 flex gap-4 items-center">
            <img src={item.image} className="w-20 h-20 object-cover rounded-lg" alt={item.name} />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-slate-500 text-sm">₹{item.price.toFixed(0)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateItem(item.product, Math.max(1, item.quantity - 1))} className="btn-outline !px-2 !py-1">−</button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button onClick={() => updateItem(item.product, item.quantity + 1)} className="btn-outline !px-2 !py-1">+</button>
            </div>
            <p className="font-semibold w-24 text-right">₹{(item.price * item.quantity).toFixed(0)}</p>
            <button onClick={() => removeItem(item.product)} className="text-red-500 hover:text-red-700 ml-2">✕</button>
          </div>
        ))}
      </div>

      <div className="card p-6 h-fit">
        <h2 className="font-display text-lg font-bold mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{cart.subtotal?.toFixed(0)}</span></div>
          <div className="flex justify-between"><span>Tax (18%)</span><span>₹{cart.tax?.toFixed(0)}</span></div>
          <div className="flex justify-between text-emerald-600"><span>Discount</span><span>−₹{cart.discount?.toFixed(0)}</span></div>
          <hr className="border-slate-200 dark:border-slate-700" />
          <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{cart.total?.toFixed(0)}</span></div>
        </div>
        <Link to="/checkout" className="btn-primary w-full text-center block mt-5">Proceed to Checkout</Link>
      </div>
    </div>
  );
}
