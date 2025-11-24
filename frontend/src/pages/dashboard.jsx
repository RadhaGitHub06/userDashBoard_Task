// frontend/src/pages/dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import api from "../api";
import { LogOut, User, Clock } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { error } = useToast();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      const res = await api.get("/api/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("fetchProfile err:", err);
      const msg = err?.response?.data?.message || "Failed to load profile";
      error(msg);
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!user) return null;

  return (
    <div className="min-h-screen p-6 flex flex-col items-center ">
      
      {/* Page Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          Welcome Back 👋
        </h1>

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl shadow transition-all"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Profile Card */}
      <div className="w-full max-w-4xl  backdrop-blur-xl shadow-xl rounded-2xl p-8">
        <div className="flex items-center gap-6 flex-col sm:flex-row">
          
          {/* Avatar */}
          <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full shadow-md">
            <User size={50} className="text-white" />
          </div>

          {/* User Details */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-600 text-lg">{user.email}</p>

            <div className="mt-4 space-y-1">
              <p className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock size={16} className="text-indigo-600" />
                Member since:{" "}
                <span className="font-medium text-gray-700">
                  {new Date(user.createdAt).toLocaleString()}
                </span>
              </p>

              <p className="text-gray-500 text-sm">
                User ID:{" "}
                <span className="font-mono text-gray-800">{user._id}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Extra Buttons Section */}
      <div className="w-full max-w-4xl mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <button
          onClick={() => navigate("/notes")}
          className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl active:scale-95 transition-all"
        >
          Manage Notes
        </button>

       
      </div>
    </div>
  );
}
