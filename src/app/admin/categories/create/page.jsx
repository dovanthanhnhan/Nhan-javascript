"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCategory } from "@/services/categoryService";

export default function CreateCategoryPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    cat_name: "",
    alias: "",
    parent_id: 0,
    status: 1,
    trash: 0,
  });

  // ================= CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "parent_id" || name === "status" || name === "trash"
          ? Number(value)
          : value,
    }));
  };

  // ================= AUTO SLUG =================
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.cat_name) {
      setErrors({ message: "Tên danh mục không được để trống!" });
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      const payload = {
        ...formData,
        alias: formData.alias || generateSlug(formData.cat_name),
      };

      await createCategory(payload);

      setSuccess("Tạo danh mục thành công!");

      setTimeout(() => {
        router.push("/admin/categories");
      }, 1000);

    } catch (err) {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Lỗi server";

      setErrors({ message });
    } finally {
      setLoading(false);
    }
  };

  // ================= UI =================
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4">

      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-xl border border-blue-100">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          ➕ Thêm danh mục
        </h2>

        {/* ALERT */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-700 text-center text-sm">
            {success}
          </div>
        )}

        {errors.message && (
          <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-600 text-center text-sm">
            {errors.message}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tên danh mục
            </label>
            <input
              name="cat_name"
              placeholder="Nhập tên danh mục..."
              className="w-full border border-gray-300 rounded-lg p-2.5 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={formData.cat_name}
              onChange={handleChange}
            />
          </div>

          {/* ALIAS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Slug
            </label>
            <input
              name="alias"
              placeholder="Tự tạo nếu bỏ trống..."
              className="w-full border border-gray-300 rounded-lg p-2.5 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={formData.alias}
              onChange={handleChange}
            />
          </div>

          {/* PARENT */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parent ID
            </label>
            <input
              type="number"
              name="parent_id"
              className="w-full border border-gray-300 rounded-lg p-2.5 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={formData.parent_id}
              onChange={handleChange}
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trạng thái
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
              <option value={1}>Hiển thị</option>
              <option value={0}>Ẩn</option>
            </select>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 
            text-white py-2.5 rounded-lg font-medium shadow-md
            transition duration-200
            hover:shadow-lg active:scale-95 disabled:opacity-60"
          >
            {loading ? "Đang xử lý..." : "Tạo danh mục"}
          </button>

        </form>
      </div>
    </div>
  );
}