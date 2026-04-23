"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getBrandById,
  updateBrand,
} from "@/services/brandService"; // Đảm bảo đã có 2 hàm này trong service

export default function EditBrandPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  // Khởi tạo state khớp chính xác với cột trong db_brands
  const [formData, setFormData] = useState({
    brand_name: "",
    alias: "",
    status: 1,
    trash: 0,
  });

  // ================= 1. LOAD DỮ LIỆU CŨ =================
  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getBrandById(id);
        // Tùy vào cấu trúc API trả về (res.data hoặc res)
        const data = res.data || res;

        setFormData({
          brand_name: data.brand_name || "",
          alias: data.alias || "",
          status: data.status ?? 1,
          trash: data.trash ?? 0,
        });

      } catch (err) {
        console.error(err);
        setErrors({ message: "Không thể tải dữ liệu thương hiệu này!" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ================= 2. XỬ LÝ THAY ĐỔI =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "status" || name === "trash" ? Number(value) : value,
    }));
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  // ================= 3. GỬI CẬP NHẬT =================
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
        alias: formData.alias || generateSlug(formData.brand_name),
      };

      await updateBrand(id, payload);

      setSuccess("Cập nhật thương hiệu thành công! ✨");

      // Quay về danh sách sau 1 giây
      setTimeout(() => {
        router.push("/admin/brands");
      }, 1000);

    } catch (err) {
      const message = err?.response?.data?.message || "Lỗi cập nhật server";
      setErrors({ message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
        
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">
          ✏️ Chỉnh sửa Thương hiệu #{id}
        </h2>

        {/* Khu vực thông báo */}
        <div className="space-y-2 mb-4">
          {loading && !formData.brand_name && (
            <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm animate-pulse text-center">
              Đang tải dữ liệu gốc...
            </div>
          )}
          {success && (
            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm text-center border border-green-200">
              {success}
            </div>
          )}
          {errors.message && (
            <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm text-center border border-red-200">
              {errors.message}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Brand Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Tên thương hiệu
            </label>
            <input
              name="brand_name"
              type="text"
              className="w-full border border-slate-300 p-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              value={formData.brand_name}
              onChange={handleChange}
            />
          </div>

          {/* Alias */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Đường dẫn (Alias)
            </label>
            <input
              name="alias"
              type="text"
              className="w-full border border-slate-300 p-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              value={formData.alias}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Trạng thái
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              >
                <option value={1}>Hiển thị</option>
                <option value={0}>Ẩn</option>
              </select>
            </div>

            {/* Trash */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Thùng rác
              </label>
              <select
                name="trash"
                value={formData.trash}
                onChange={handleChange}
                className="w-full border border-slate-300 p-2.5 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              >
                <option value={0}>Hoạt động</option>
                <option value={1}>Đã xóa tạm</option>
              </select>
            </div>
          </div>

          {/* Nút Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-800 hover:bg-black text-white py-3 rounded-xl font-bold shadow-md transition duration-200 active:scale-95 disabled:opacity-50"
          >
            {loading ? "Đang xử lý..." : "Lưu thay đổi"}
          </button>

          {/* Nút Quay lại */}
          <button
            type="button"
            onClick={() => router.back()}
            className="w-full bg-white border border-slate-300 text-slate-600 py-2 rounded-xl text-sm font-medium hover:bg-slate-50 transition"
          >
            Hủy bỏ
          </button>

        </form>
      </div>
    </div>
  );
}