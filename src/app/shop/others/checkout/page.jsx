"use client";

import React, { useEffect, useState } from "react";
import CartPage from "../cart/page";
import { useAuth } from "@/context/AuthProvider";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orderService";


const Page = () => {
  const { user } = useAuth();
  const { cart, setCart, total } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    user_id: "",
    customer_name: "",
    address: "",
    phone: "",
    email: "",
    total: 0,
    note: "",
    status: 1,
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        user_id: user.user_id || "",
        customer_name: user.fullname || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      total: total || 0,
    }));
  }, [total]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Bạn chưa đăng nhập!");
      return;
    }

    if (cart.length === 0) {
      setError("Giỏ hàng trống!");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await createOrder({
        order: formData,
        detail: cart,
      });

      setSuccess("Đặt hàng thành công 🎉");
      setCart([]);
    } catch (err) {
      console.log(err);
      setError("Lỗi xử lý đơn hàng!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Thanh toán đơn hàng
        </h1>

        {/* messages */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-600 rounded-lg">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-md space-y-4"
          >
            <h2 className="text-xl font-semibold mb-2">
              Thông tin khách hàng
            </h2>

            <input
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              placeholder="Họ và tên"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Số điện thoại"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Địa chỉ giao hàng"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Ghi chú (tuỳ chọn)"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Đang xử lý..." : "Đặt hàng ngay"}
            </button>
          </form>

          {/* CART */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold mb-4">
              Đơn hàng của bạn
            </h2>

            <CartPage />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Page;