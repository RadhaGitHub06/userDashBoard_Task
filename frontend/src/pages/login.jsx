// frontend/src/pages/login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";
import { Mail, Lock, LogIn } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/api/auth/login", form);
      const data = res.data;

      if (data?.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        success("Logged in successfully!");
        navigate("/dashboard");
      } else {
        error(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message || "Server error, please try again later";
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden flex items-center justify-center ">

      {/* LOGIN CARD */}
      <form
        onSubmit={handleLogin}
        className="w-full mt-[-100px] max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/40 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          Welcome Back 👋
        </h2>

        {/* Email */}
        <label className="block mb-2 text-gray-700 font-medium">Email</label>
        <div className="flex items-center gap-3 p-3 bg-white border rounded-xl mb-4 shadow-sm">
          <Mail className="text-indigo-600" size={20} />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full outline-none"
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Password */}
        <label className="block mb-2 text-gray-700 font-medium">Password</label>
        <div className="flex items-center gap-3 p-3 bg-white border rounded-xl mb-4 shadow-sm">
          <Lock className="text-indigo-600" size={20} />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full outline-none"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        >
          <LogIn size={20} />
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* Register Link */}
        <p className="text-center text-gray-600 mt-6">
          New here?{" "}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
