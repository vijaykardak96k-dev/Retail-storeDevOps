import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import * as ordersApi from "../api/orders";

export default function Checkout() {
  const { cart, clear } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ line1: "", line2: "", city: "", state: "", pincode: "" });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const order = await ordersApi.createOrder({
        products: cart.items.map((i) => ({
          product: i.product, name: i.name, image: i.image, price: i.price, quantity: i.quantity,
        })),
        subtotal: cart.subtotal,
        tax: cart.tax,
        discount: cart.discount,
        total: cart.total,
        address,
        paymentMethod,
      });
      await clear();
      setPlacedOrder(order);
      toast.success("Order placed successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="font-display text-2xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-slate-500 mb-1">Order ID: <span className="font-mono font-semibold">{placedOrder.orderId}</span></p>
        <p className="text-slate-500 mb-6">Total: ₹{placedOrder.total?.toFixed(0)}</p>
        <button onClick={() => navigate("/dashboard")} className="btn-primary">View My Orders</button>
      </div>
    );
  }

  if (!cart.items?.length) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center text-slate-500">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
      <form onSubmit={handlePlaceOrder} className="md:col-span-2 space-y-6">
        <div className="card p-6">
          <h2 className="font-display text-lg font-bold mb-4">Shipping Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="Address Line 1" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} className="input col-span-2" />
            <input placeholder="Address Line 2" value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} className="input col-span-2" />
            <input required placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input" />
            <input required placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input" />
            <input required placeholder="Pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} className="input" />
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-bold mb-4">Payment Method</h2>
          <div className="space-y-2">
            {["COD", "CARD", "UPI"].map((m) => (
              <label key={m} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer">
                <input type="radio" name="pm" checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} />
                {m === "COD" ? "Cash on Delivery" : m === "CARD" ? "Credit / Debit Card" : "UPI"}
              </label>
            ))}
          </div>
        </div>
        <button disabled={submitting} className="btn-primary w-full">{submitting ? "Placing order..." : "Place Order"}</button>
      </form>

      <div className="card p-6 h-fit">
        <h2 className="font-display text-lg font-bold mb-4">Order Summary</h2>
        {cart.items.map((i) => (
          <div key={i.product} className="flex justify-between text-sm py-1">
            <span>{i.name} × {i.quantity}</span>
            <span>₹{(i.price * i.quantity).toFixed(0)}</span>
          </div>
        ))}
        <hr className="my-3 border-slate-200 dark:border-slate-700" />
        <div className="flex justify-between font-bold"><span>Total</span><span>₹{cart.total?.toFixed(0)}</span></div>
      </div>
    </div>
  );
}
