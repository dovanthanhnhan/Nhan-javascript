"use client";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { logout } from "@/services/authService";
import Link from "next/link";

export default function AdminHeader() {
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <div className="w-full flex justify-between items-center bg-white px-6 py-4 rounded-xl shadow border border-gray-200">

      {/* Left */}
      <div>
        <h2 className="text-lg md:text-xl font-semibold text-gray-800">
          👋 Xin chào {user?.fullname || "Admin"}
        </h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Nút về shop */}
        <Link
          href="/shop"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200 shadow-sm hover:shadow-md"
        >
          🛒 <span className="hidden md:inline">Shop</span>
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 shadow-sm hover:shadow-md"
        >
          🚪 <span className="hidden md:inline">Logout</span>
        </button>

      </div>
    </div>
  );
}