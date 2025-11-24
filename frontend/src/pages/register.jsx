// frontend/src/pages/register.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";
import { User, Mail, Lock, UserPlus } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/api/auth/register", form);
      const data = res.data;

      if (data?.user) {
        success("Account created successfully! Please login.");
        navigate("/login");
      } else {
        error(data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message || "Server error, try again later";
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-12 flex items-center justify-center overflow-hidden ">

      {/* REGISTER CARD */}
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl mt-[-100px] rounded-2xl p-6 border border-white/40 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          Create Your Account ✨
        </h2>

        {/* Full Name */}
        <label className="block mb-2 text-gray-700 font-medium">Full Name</label>
        <div className="flex items-center gap-3 p-3 bg-white border rounded-xl mb-4 shadow-sm">
          <User className="text-indigo-600" size={20} />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full outline-none"
            placeholder="Enter your full name"
            required
          />
        </div>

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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
        >
          <UserPlus size={20} />
          {loading ? "Creating..." : "Create Account"}
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}
