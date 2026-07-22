import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as productsApi from "../api/products";
import * as ordersApi from "../api/orders";
import * as usersApi from "../api/users";

const TABS = ["Dashboard", "Products", "Categories", "Orders", "Users"];
const emptyProduct = { name: "", brand: "", category: "", description: "", price: "", discountPercentage: 0, image: "", stock: 0 };

export default function AdminDashboard() {
  const [tab, setTab] = useState("Dashboard");
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-5 gap-8">
      <aside className="card p-4 h-fit md:col-span-1">
        <p className="font-semibold mb-3">Admin Panel</p>
        <nav className="space-y-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${tab === t ? "bg-brand-600 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
              {t}
            </button>
          ))}
        </nav>
      </aside>
      <div className="md:col-span-4">
        {tab === "Dashboard" && <DashboardStats />}
        {tab === "Products" && <ProductManagement />}
        {tab === "Categories" && <CategoryManagement />}
        {tab === "Orders" && <OrderManagement />}
        {tab === "Users" && <UserManagement />}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="card p-5">
      <p className="text-slate-500 text-sm">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color || ""}`}>{value}</p>
    </div>
  );
}

function DashboardStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    (async () => {
      const [productStats, orderStats, userStats] = await Promise.all([
        productsApi.getProductStats(),
        ordersApi.getOrderStats(),
        usersApi.getUserStats(),
      ]);
      setStats({ ...productStats, ...orderStats, ...userStats });
    })();
  }, []);

  if (!stats) return <p className="text-slate-500">Loading analytics...</p>;

  const maxCategoryCount = Math.max(...stats.categoryCounts.map((c) => c.count), 1);

  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl font-bold">Dashboard Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Total Products" value={stats.totalProducts} />
        <StatCard label="Total Orders" value={stats.totalOrders} />
        <StatCard label="Revenue" value={`₹${stats.revenue?.toLocaleString("en-IN")}`} color="text-emerald-600" />
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-4">Products by Category</h2>
        <div className="space-y-2">
          {stats.categoryCounts.map((c) => (
            <div key={c._id} className="flex items-center gap-3">
              <span className="w-32 text-sm">{c._id}</span>
              <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-3">
                <div className="bg-brand-600 h-3 rounded-full" style={{ width: `${(c.count / maxCategoryCount) * 100}%` }} />
              </div>
              <span className="text-sm text-slate-500 w-8 text-right">{c.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold mb-4">Recent Orders</h2>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-700">
            <th className="py-2">Order ID</th><th>Total</th><th>Status</th>
          </tr></thead>
          <tbody>
            {stats.recentOrders?.map((o) => (
              <tr key={o._id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="py-2 font-mono">{o.orderId}</td>
                <td>₹{o.total?.toFixed(0)}</td>
                <td>{o.shippingStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductManagement() {
  const [items, setItems] = useState([]);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct);

  const load = () => productsApi.getProducts({ search, page, limit: 10 }).then((d) => { setItems(d.items); setPages(d.pages); });

  useEffect(() => { load(); }, [page, search]);

  const openNew = () => { setEditing("new"); setForm(emptyProduct); };
  const openEdit = (p) => { setEditing(p._id); setForm(p); };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editing === "new") await productsApi.createProduct(form);
      else await productsApi.updateProduct(editing, form);
      toast.success("Product saved");
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save product");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    await productsApi.deleteProduct(id);
    toast.success("Product deleted");
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-display text-2xl font-bold">Product Management</h1>
        <button onClick={openNew} className="btn-primary">+ Add Product</button>
      </div>
      <input placeholder="Search products..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input mb-4 max-w-sm" />

      {editing && (
        <form onSubmit={save} className="card p-6 mb-6 grid grid-cols-2 gap-3">
          <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input col-span-2" />
          <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input" />
          <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" />
          <input required type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="input" />
          <input type="number" placeholder="Discount %" value={form.discountPercentage} onChange={(e) => setForm({ ...form, discountPercentage: Number(e.target.value) })} className="input" />
          <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} className="input" />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input" />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input col-span-2" rows="2" />
          <div className="col-span-2 flex gap-2">
            <button className="btn-primary">Save</button>
            <button type="button" onClick={() => setEditing(null)} className="btn-outline">Cancel</button>
          </div>
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b border-slate-200 dark:border-slate-700">
            <th className="p-3">Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="p-3">{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
                <td className="space-x-2">
                  <button onClick={() => openEdit(p)} className="text-brand-600">Edit</button>
                  <button onClick={() => remove(p._id)} className="text-red-500">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 mt-4">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 rounded ${page === i + 1 ? "bg-brand-600 text-white" : "border border-slate-300 dark:border-slate-700"}`}>{i + 1}</button>
        ))}
      </div>
    </div>
  );
}

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  useEffect(() => { productsApi.getCategories().then(setCategories); }, []);
  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-4">Category Management</h1>
      <p className="text-slate-500 text-sm mb-4">Categories are seeded automatically. Assign products to a category by typing its exact name in Product Management.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {categories.map((c) => (
          <div key={c._id} className="card p-4 font-medium">{c.name}</div>
        ))}
      </div>
    </div>
  );
}

function OrderManagement() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);

  const load = () => ordersApi.getAllOrders({ search, page, limit: 10 }).then((d) => { setItems(d.items); setPages(d.pages); });
  useEffect(() => { load(); }, [search, page]);

  const updateStatus = async (id, shippingStatus) => {
    await ordersApi.updateOrderStatus(id, { shippingStatus });
    toast.success("Order status updated");
    load();
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-4">Order Management</h1>
      <input placeholder="Search by Order ID..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input mb-4 max-w-sm" />
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b border-slate-200 dark:border-slate-700">
            <th className="p-3">Order ID</th><th>Total</th><th>Payment</th><th>Status</th>
          </tr></thead>
          <tbody>
            {items.map((o) => (
              <tr key={o._id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="p-3 font-mono">{o.orderId}</td>
                <td>₹{o.total?.toFixed(0)}</td>
                <td>{o.paymentMethod} · {o.paymentStatus}</td>
                <td>
                  <select value={o.shippingStatus} onChange={(e) => updateStatus(o._id, e.target.value)} className="input !py-1 !w-auto text-sm">
                    {["processing", "shipped", "out-for-delivery", "delivered", "cancelled"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 mt-4">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 rounded ${page === i + 1 ? "bg-brand-600 text-white" : "border border-slate-300 dark:border-slate-700"}`}>{i + 1}</button>
        ))}
      </div>
    </div>
  );
}

function UserManagement() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);

  const load = () => usersApi.getAllUsers({ search, page, limit: 10 }).then((d) => { setItems(d.items); setPages(d.pages); });
  useEffect(() => { load(); }, [search, page]);

  const toggleBlock = async (u) => {
    await usersApi.blockUser(u._id, !u.isBlocked);
    toast.success(u.isBlocked ? "User unblocked" : "User blocked");
    load();
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-4">User Management</h1>
      <input placeholder="Search by name or email..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input mb-4 max-w-sm" />
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b border-slate-200 dark:border-slate-700">
            <th className="p-3">Name</th><th>Email</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            {items.map((u) => (
              <tr key={u._id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="p-3">{u.name}</td>
                <td>{u.email}</td>
                <td>{u.isBlocked ? <span className="text-red-500">Blocked</span> : <span className="text-emerald-600">Active</span>}</td>
                <td>
                  <button onClick={() => toggleBlock(u)} className={u.isBlocked ? "text-emerald-600" : "text-red-500"}>
                    {u.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 mt-4">
        {Array.from({ length: pages }).map((_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 rounded ${page === i + 1 ? "bg-brand-600 text-white" : "border border-slate-300 dark:border-slate-700"}`}>{i + 1}</button>
        ))}
      </div>
    </div>
  );
}
