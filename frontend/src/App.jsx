// frontend/src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import Notes from "./pages/notes";

export default function App() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Login", path: "/login" },
    { label: "Sign in", path: "/register" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Notes", path: "/notes" },
  ];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-200 via-white to-purple-200 ">
      
      {/* NAVBAR */}
      <header className="backdrop-blur-md bg-white/60 shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            {navItems.map((nav, idx) => (
              <Link
                key={idx}
                to={nav.path}
                className="hover:text-blue-600 transition-all"
              >
                {nav.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div className="md:hidden bg-white shadow-md border-t">
            {navItems.map((nav, idx) => (
              <Link
                key={idx}
                to={nav.path}
                className="block px-6 py-3 border-b hover:bg-slate-50 text-sm"
                onClick={() => setOpen(false)}
              >
                {nav.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">
        <Routes>
          <Route
            path="/"
            element={
              <div className="text-center py-20">
                <h1 className="text-4xl font-bold text-slate-800 mb-4">
                  Welcome to <span className="text-blue-600">PrimeTrade.ai</span>
                </h1>
                <p className="text-slate-600 max-w-lg mx-auto">
                  A sleek and secure platform — get started by logging in.
                </p>
              </div>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}
