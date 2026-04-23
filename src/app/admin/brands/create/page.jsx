"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrand } from "@/services/brandService"; // Đảm bảo bạn đã tạo hàm này

export default function CreateBrandPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  // Khởi tạo dựa trên các cột trong db_brands
  const [formData, setFormData] = useState({
    brand_name: "",
    alias: "",
    status: 1,
    trash: 0,
  });

  // Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "status" || name === "trash" ? Number(value) : value,
    }));
  };

  // Tự động tạo Slug từ tên thương hiệu
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .normalize("NFD") // Chuyển tiếng Việt có dấu thành không dấu
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  // Gửi dữ liệu về Backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.brand_name) {
      setErrors({ message: "Tên thương hiệu không được để trống!" });
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      const payload = {
        ...formData,
        // Nếu người dùng không nhập alias thì tự tạo từ brand_name
        alias: formData.alias || generateSlug(formData.brand_name),
      };

      await createBrand(payload);

      setSuccess("Tạo thương hiệu thành công! 🎉");

      // Chuyển hướng sau 1.5 giây
      setTimeout(() => {
        router.push("/admin/brands");
      }, 1500);

    } catch (err) {
      const message =
        err?.response?.data?.message || "Lỗi khi kết nối đến CSDL";
      setErrors({ message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-xl border border-indigo-100">
        
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          🏷️ Thêm Thương Hiệu Mới
        </h2>

        {/* Thông báo */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 text-center text-sm border border-green-200">
            {success}
          </div>
        )}

        {errors.message && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-600 text-center text-sm border border-red-200">
            {errors.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Brand Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Tên thương hiệu <span className="text-red-500">*</span>
            </label>
            <input
              name="brand_name"
              type="text"
              placeholder="VD: Dalat Hasfarm..."
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              value={formData.brand_name}
              onChange={handleChange}
            />
          </div>

          {/* Alias / Slug */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Đường dẫn (Alias)
            </label>
            <input
              name="alias"
              type="text"
              placeholder="Để trống sẽ tự động tạo..."
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              value={formData.alias}
              onChange={handleChange}
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Trạng thái hiển thị
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            >
              <option value={1}>✅ Hiển thị</option>
              <option value={0}>❌ Ẩn</option>
            </select>
          </div>

          {/* Nút bấm */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow-lg transition duration-200 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Đang lưu...
                </span>
              ) : (
                "Lưu thương hiệu"
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}