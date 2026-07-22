import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import * as usersApi from "../api/users";
import * as ordersApi from "../api/orders";
import * as productsApi from "../api/products";

const TABS = ["Profile", "Orders", "Addresses", "Wishlist", "Settings"];

export default function Dashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState("Profile");
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [addressForm, setAddressForm] = useState({ label: "Home", line1: "", city: "", state: "", pincode: "" });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });

  const loadProfile = () => usersApi.getProfile().then(setProfile);

  useEffect(() => { loadProfile(); }, []);
  useEffect(() => {
    if (tab === "Orders") ordersApi.getMyOrders().then(setOrders);
    if (tab === "Wishlist") {
      usersApi.getWishlist().then(async (ids) => {
        const products = await Promise.all(ids.map((id) => productsApi.getProduct(id).catch(() => null)));
        setWishlist(products.filter(Boolean));
      });
    }
  }, [tab]);

  const saveProfile = async (e) => {
    e.preventDefault();
    await usersApi.updateProfile({ name: profile.name, phone: profile.phone });
    toast.success("Profile updated");
  };

  const addAddress = async (e) => {
    e.preventDefault();
    const addresses = await usersApi.addAddress(addressForm);
    setProfile({ ...profile, addresses });
    setAddressForm({ label: "Home", line1: "", city: "", state: "", pincode: "" });
    toast.success("Address added");
  };

  const deleteAddress = async (id) => {
    const addresses = await usersApi.deleteAddress(id);
    setProfile({ ...profile, addresses });
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await usersApi.changePassword(passwordForm);
      toast.success("Password updated");
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password");
    }
  };

  const removeWishlistItem = async (id) => {
    await usersApi.removeFromWishlist(id);
    setWishlist(wishlist.filter((p) => p._id !== id));
  };

  if (!profile) return <div className="max-w-5xl mx-auto px-4 py-16 text-center text-slate-500">Loading dashboard...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-4 gap-8">
      <aside className="card p-4 h-fit">
        <p className="font-semibold mb-3">Hi, {user.name}</p>
        <nav className="space-y-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${tab === t ? "bg-brand-600 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              {t}
            </button>
          ))}
          <Link to="/cart" className="block w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Cart</Link>
        </nav>
      </aside>

      <div className="md:col-span-3">
        {tab === "Profile" && (
          <form onSubmit={saveProfile} className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-bold">My Profile</h2>
            <input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Name" />
            <input className="input" value={profile.email} disabled />
            <input className="input" value={profile.phone || ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="Phone" />
            <button className="btn-primary">Save Changes</button>
          </form>
        )}

        {tab === "Orders" && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold">Order History</h2>
            {orders.length === 0 && <p className="text-slate-500 text-sm">No orders yet.</p>}
            {orders.map((o) => (
              <div key={o._id} className="card p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-sm font-semibold">{o.orderId}</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-300">{o.shippingStatus}</span>
                </div>
                <p className="text-sm text-slate-500">{o.products.length} item(s) · Total ₹{o.total?.toFixed(0)} · {o.paymentMethod}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "Addresses" && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold">Saved Addresses</h2>
            {profile.addresses?.map((a) => (
              <div key={a._id} className="card p-4 flex justify-between items-start">
                <div className="text-sm">
                  <p className="font-medium">{a.label}</p>
                  <p className="text-slate-500">{a.line1}, {a.city}, {a.state} - {a.pincode}</p>
                </div>
                <button onClick={() => deleteAddress(a._id)} className="text-red-500 text-sm">Remove</button>
              </div>
            ))}
            <form onSubmit={addAddress} className="card p-6 space-y-3">
              <h3 className="font-semibold">Add New Address</h3>
              <input required placeholder="Address Line" value={addressForm.line1} onChange={(e) => setAddressForm({ ...addressForm, line1: e.target.value })} className="input" />
              <div className="grid grid-cols-3 gap-3">
                <input required placeholder="City" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} className="input" />
                <input required placeholder="State" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} className="input" />
                <input required placeholder="Pincode" value={addressForm.pincode} onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })} className="input" />
              </div>
              <button className="btn-primary">Add Address</button>
            </form>
          </div>
        )}

        {tab === "Wishlist" && (
          <div>
            <h2 className="font-display text-lg font-bold mb-4">My Wishlist</h2>
            {wishlist.length === 0 && <p className="text-slate-500 text-sm">Your wishlist is empty.</p>}
            <div className="grid grid-cols-2 gap-4">
              {wishlist.map((p) => (
                <div key={p._id} className="card p-3 flex gap-3">
                  <img src={p.image} className="w-16 h-16 rounded-lg object-cover" alt="" />
                  <div className="flex-1">
                    <Link to={`/products/${p._id}`} className="font-medium text-sm hover:text-brand-600">{p.name}</Link>
                    <p className="text-sm font-semibold">₹{p.price}</p>
                    <button onClick={() => removeWishlistItem(p._id)} className="text-xs text-red-500">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "Settings" && (
          <form onSubmit={changePassword} className="card p-6 space-y-4">
            <h2 className="font-display text-lg font-bold">Change Password</h2>
            <input required type="password" placeholder="Current Password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className="input" />
            <input required type="password" placeholder="New Password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className="input" />
            <button className="btn-primary">Update Password</button>
          </form>
        )}
      </div>
    </div>
  );
}
