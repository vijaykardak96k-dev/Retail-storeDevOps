import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="card p-8">
        <h1 className="font-display text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-slate-500 text-sm mb-6">Log in to continue shopping.</p>
        <form onSubmit={submit} className="space-y-4">
          <input required type="text" placeholder="Email (or admin username)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
          <input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input" />
          <button disabled={loading} className="btn-primary w-full">{loading ? "Logging in..." : "Login"}</button>
        </form>
        <p className="text-sm text-slate-500 mt-4">
          Don't have an account? <Link to="/register" className="text-brand-600 font-medium">Register</Link>
        </p>
        <p className="text-xs text-slate-400 mt-4">Admin demo login: username <b>Vijay</b>, password <b>123</b></p>
      </div>
    </div>
  );
}
