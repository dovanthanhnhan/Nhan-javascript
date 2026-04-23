"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProductById, updateProduct } from "@/services/productService";
import CategorySelect from "@/components/common/CategorySelect";
import { isEmpty, validateProduct } from "@/utils/validators";

const EditForm = () => {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: "",
    brand_id: "",
    detail: "",
    price: "",
    sale_price: "",
    image: "",
    launch_date: "",
    tag: "",
    summary: "",
    status: "1",
    trash: 0,
    view: 50,
  });

  // ================= LOAD DATA =================
  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);

        setFormData({
          product_name: data.product_name || "",
          alias: data.alias || "",
          cat_id: data.cat_id || "",
          brand_id: data.brand_id || "",
          detail: data.detail || "",
          price: data.price || "",
          sale_price: data.sale_price || "",
          image: data.image || "",
          launch_date: data.launch_date
            ? data.launch_date.replace(" ", "T").slice(0, 16)
            : "",
          tag: data.tag || "",
          summary: data.summary || "",
          status: data.status ?? "1",
          trash: data.trash ?? 0,
          view: data.view ?? 50,
        });
      } catch (e) {
        setErrors({ message: "Không load được dữ liệu sản phẩm!" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox") {
      newValue = checked ? 1 : 0;
    } else if (type === "number" || name === "cat_id" || name === "brand_id" || name === "trash") {
      newValue = value === "" ? "" : Number(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateErrors = validateProduct(formData);
    setErrors(validateErrors);

    if (!isEmpty(validateErrors)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      setLoading(true);
      await updateProduct(id, formData);
      setSuccess("Cập nhật sản phẩm thành công!");
      
      setTimeout(() => {
        router.push("/admin/products");
      }, 1500);
    } catch (e) {
      setErrors({
        message: e?.response?.data?.error || "Lỗi khi cập nhật sản phẩm",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-xl border border-blue-100">
        
        {/* TITLE */}
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-6">
          ✏️ Cập nhật sản phẩm (ID: {id})
        </h2>

        {/* ALERTS */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center text-sm font-medium">
            ✅ {success}
          </div>
        )}

        {errors.message && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg text-center text-sm font-medium">
            ❌ {errors.message}
          </div>
        )}

        {loading && !success && (
          <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-lg text-center text-sm animate-pulse">
            ⏳ Đang xử lý dữ liệu...
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Tên sản phẩm */}
          <div>
            <label className="text-sm font-medium text-gray-700">Tên sản phẩm</label>
            <input
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              className={`w-full border rounded-lg p-2.5 mt-1 outline-none focus:ring-2 focus:ring-blue-500 ${errors.product_name ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Nhập tên sản phẩm..."
            />
            {errors.product_name && <p className="text-red-500 text-xs mt-1">{errors.product_name}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Danh mục */}
            <div>
              <label className="text-sm font-medium text-gray-700">Danh mục</label>
              <CategorySelect
                name="cat_id"
                value={formData.cat_id}
                onChange={handleChange}
              />
            </div>

            {/* Thương hiệu - Đã cập nhật theo DB của bạn */}
            <div>
              <label className="text-sm font-medium text-gray-700">Thương hiệu</label>
              <select
                name="brand_id"
                value={formData.brand_id}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Chọn thương hiệu --</option>
                <option value="1">DALAT HASFRAM</option>
                <option value="2">UNIFARM</option>
                <option value="3">VIET FLOWER</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Giá gốc */}
            <div>
              <label className="text-sm font-medium text-gray-700">Giá gốc</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none"
              />
            </div>
            {/* Giá khuyến mãi */}
            <div>
              <label className="text-sm font-medium text-gray-700">Giá khuyến mãi</label>
              <input
                type="number"
                name="sale_price"
                value={formData.sale_price}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none"
              />
            </div>
          </div>

          {/* Hình ảnh */}
          <div>
            <label className="text-sm font-medium text-gray-700">Đường dẫn ảnh (URL)</label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none"
              placeholder="https://example.com/image.jpg"
            />
            {formData.image && (
              <div className="mt-3 p-2 border rounded-lg w-fit bg-gray-50">
                <img src={formData.image} alt="Preview" className="h-24 object-contain rounded" />
              </div>
            )}
          </div>

          {/* Trạng thái và Thùng rác */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Trạng thái hiển thị</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none"
              >
                <option value="1">Hiển thị (Public)</option>
                <option value="0">Ẩn (Draft)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Thùng rác</label>
              <select
                name="trash"
                value={formData.trash}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2.5 mt-1 outline-none"
              >
                <option value="0">Hoạt động</option>
                <option value="1">Trong thùng rác</option>
              </select>
            </div>
          </div>

          {/* Nút tác vụ */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold transition"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold shadow-lg transition active:scale-95 disabled:opacity-50"
            >
              {loading ? "Đang lưu..." : "Cập nhật sản phẩm"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditForm;