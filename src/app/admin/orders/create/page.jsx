"use client";

import { useState } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import { createOrder } from "@/services/orderService"; // Đảm bảo bạn đã tạo service này

const CreateOrderForm = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    user_id: "",
    customer_name: "",
    address: "",
    phone: "",
    email: "",
    total: "",
    note: "",
    status: 1,
    trash: 0,
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    // Chuyển đổi kiểu số cho các trường ID, Total và Status
    if (type === "number" || name === "user_id" || name === "status") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      // Gửi dữ liệu dưới dạng JSON (thông thường đơn hàng không dùng FormData trừ khi có ảnh)
      await createOrder(formData);

      setSuccess("Tạo đơn hàng thành công! 🎉");
      
      // Chuyển hướng về danh sách sau 1.5 giây
      setTimeout(() => {
        router.push("/admin/orders");
      }, 1500);

    } catch (err) {
      const message =
        err?.response?.data?.message || "Lỗi khi tạo đơn hàng";
      setErrors({ message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10 px-4">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          🛒 Tạo đơn hàng mới
        </h2>

        {/* THÔNG BÁO */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 text-center text-sm shadow-sm">
            {success}
          </div>
        )}
        {errors.message && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-600 text-center text-sm shadow-sm">
            {errors.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* USER ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mã khách hàng (User ID)</label>
              <input
                type="number"
                name="user_id"
                placeholder="VD: 5"
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.user_id}
                onChange={handleChange}
                required
              />
            </div>

            {/* CUSTOMER NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên người nhận</label>
              <input
                name="customer_name"
                placeholder="Nguyễn Văn A"
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.customer_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* ADDRESS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ giao hàng</label>
            <input
              name="address"
              placeholder="Số nhà, tên đường, quận/huyện..."
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* PHONE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
              <input
                name="phone"
                placeholder="090..."
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* TOTAL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tổng tiền (VNĐ)</label>
            <input
              type="number"
              name="total"
              placeholder="VD: 500000"
              className="w-full border border-gray-300 rounded-lg p-2.5 font-semibold text-blue-600 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.total}
              onChange={handleChange}
              required
            />
          </div>

          {/* NOTE */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
            <textarea
              name="note"
              placeholder="Giao hàng giờ hành chính..."
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none h-24"
              value={formData.note}
              onChange={handleChange}
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái đơn hàng</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="1">Chờ xác nhận</option>
              <option value="2">Đang xử lý</option>
              <option value="3">Đang giao</option>
              <option value="4">Đã hoàn tất</option>
              <option value="0">Hủy đơn</option>
            </select>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold shadow-md transition duration-200 active:scale-95 disabled:bg-gray-400"
            >
              {loading ? "⌛ Đang tạo đơn hàng..." : "🚀 Xác nhận tạo đơn"}
            </button>
            
            <button
              type="button"
              onClick={() => router.back()}
              className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-600 py-2 rounded-lg font-medium transition"
            >
              Quay lại
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateOrderForm;