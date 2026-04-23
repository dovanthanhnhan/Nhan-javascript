"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getOrderById, updateOrder } from "@/services/orderService";

const EditOrderPage = () => {
  const { id } = useParams();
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

  // ================= 1. LOAD DỮ LIỆU ĐƠN HÀNG =================
  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getOrderById(id);

        setFormData({
          user_id: data.user_id,
          customer_name: data.customer_name,
          address: data.address,
          phone: data.phone,
          email: data.email,
          total: data.total,
          note: data.note || "",
          status: data.status,
          trash: data.trash,
        });
      } catch (e) {
        setErrors({ message: "Không tìm thấy đơn hàng này! ❌" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ================= 2. XỬ LÝ THAY ĐỔI INPUT =================
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    if (type === "number" || name === "status" || name === "trash") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  // ================= 3. SUBMIT CẬP NHẬT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrors({});

      await updateOrder(id, formData);

      setSuccess("Cập nhật đơn hàng thành công! ✨");

      // Quay về danh sách sau 1.5 giây
      setTimeout(() => {
        router.push("/admin/orders");
      }, 1500);
    } catch (e) {
      setErrors({
        message: e?.response?.data?.message || "Lỗi khi cập nhật đơn hàng",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
        
        {/* TIÊU ĐỀ */}
        <h2 className="text-2xl font-bold text-blue-800 text-center mb-6">
          📝 Cập nhật Đơn hàng #{id}
        </h2>

        {/* THÔNG BÁO */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center text-sm">
            {success}
          </div>
        )}

        {errors.message && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg text-center text-sm">
            {errors.message}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-600">Tên khách hàng</label>
              <input
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Số điện thoại</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Địa chỉ nhận hàng</label>
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-600">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Tổng tiền (VNĐ)</label>
              <input
                name="total"
                type="number"
                value={formData.total}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 font-bold text-red-600 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-600">Ghi chú đơn hàng</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 h-20 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* TRẠNG THÁI VÀ THÙNG RÁC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50 rounded-xl">
            <div>
              <label className="text-sm font-bold text-blue-700">Trạng thái xử lý</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-blue-200 rounded-lg p-2.5 mt-1 outline-none"
              >
                <option value="1">Đơn hàng mới</option>
                <option value="2">Đang đóng gói</option>
                <option value="3">Đang giao hàng</option>
                <option value="4">Đã hoàn tất</option>
                <option value="0">Đã hủy</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-blue-700">Thùng rác</label>
              <select
                name="trash"
                value={formData.trash}
                onChange={handleChange}
                className="w-full border border-blue-200 rounded-lg p-2.5 mt-1 outline-none"
              >
                <option value="0">Hoạt động (Hiện)</option>
                <option value="1">Thùng rác (Ẩn)</option>
              </select>
            </div>
          </div>

          {/* HÀNH ĐỘNG */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-medium transition"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold shadow-lg transition active:scale-95 disabled:bg-gray-400"
            >
              {loading ? "⌛ Đang lưu..." : "💾 Lưu thay đổi"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditOrderPage;