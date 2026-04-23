"use client";

import React, { useEffect, useState } from "react";
import { getProductById, updateProduct } from "@/services/productService";
import CategorySelect from "@/components/common/CategorySelect";
import { useParams, useRouter } from "next/navigation";
import { isEmpty, validateProduct } from "@/utils/validators";

const EditFrom = () => {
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
          product_name: data.product_name,
          alias: data.alias,
          cat_id: data.cat_id,
          brand_id: data.brand_id,
          detail: data.detail,
          price: data.price,
          sale_price: data.sale_price,
          image: data.image,
          launch_date: data.launch_date
            ? data.launch_date.replace(" ", "T").slice(0, 16)
            : "",
          tag: data.tag,
          summary: data.summary,
          status: data.status,
          trash: data.trash,
          view: data.view,
        });
      } catch (e) {
        setErrors({ message: "Không load được sản phẩm!" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // ================= CHANGE =================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox") newValue = checked ? 1 : 0;
    else if (type === "number") newValue = value === "" ? "" : Number(value);

    if (name === "cat_id" || name === "brand_id") {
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

    if (!isEmpty(validateErrors)) return;

    try {
      setLoading(true);

      await updateProduct(id, formData);

      setSuccess("Cập nhật sản phẩm thành công!");

      setTimeout(() => {
        router.push("/admin/products");
      }, 1000);
    } catch (e) {
      setErrors({
        message: e?.response?.data?.error || "Lỗi server",
      });
    } finally {
      setLoading(false);
    }
  };

  // ================= UI =================
  return (
    <div className="min-h-screen bg-blue-50 flex justify-center px-4 py-10">

      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-xl border border-blue-100">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-6">
          ✏️ Cập nhật sản phẩm ID = {id}
        </h2>

        {/* ALERT */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center text-sm">
            ✅ {success}
          </div>
        )}

        {errors.message && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 rounded-lg text-center text-sm">
            ❌ {errors.message}
          </div>
        )}

        {loading && (
          <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-lg text-center text-sm animate-pulse">
            ⏳ Đang tải dữ liệu...
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}
          <div>
            <label className="text-sm font-medium text-gray-700">Tên sản phẩm</label>
            <input
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            {errors.product_name && <p className="text-red-500 text-sm">{errors.product_name}</p>}
          </div>

          {/* ALIAS */}
          <div>
            <label className="text-sm font-medium text-gray-700">Alias</label>
            <input
              name="alias"
              value={formData.alias}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="text-sm font-medium text-gray-700">Danh mục</label>
            <CategorySelect
              name="cat_id"
              value={formData.cat_id || ""}
              onChange={handleChange}
            />
          </div>

          {/* BRAND */}
          <div>
            <label className="text-sm font-medium text-gray-700">Thương hiệu</label>
            <select
              name="brand_id"
              value={formData.brand_id || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1"
            >
              <option value="">-- Chọn thương hiệu --</option>
              <option value="1">DALAT HASFRAM</option>
              <option value="2">UNIFARM</option>
            </select>
          </div>

          {/* PRICE */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="price"
              placeholder="Giá"
              value={formData.price}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5"
            />
            <input
              type="number"
              name="sale_price"
              placeholder="Giá KM"
              value={formData.sale_price}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5"
            />
          </div>

          {/* IMAGE */}
          <div>
            <label className="text-sm font-medium text-gray-700">Ảnh</label>
            <input
              name="image"
              value={formData.image || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 mt-1"
            />
            {formData.image && (
              <img src={formData.image} className="w-28 mt-3 rounded-lg border" />
            )}
          </div>

          {/* STATUS */}
          <div className="grid grid-cols-2 gap-4">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5"
            >
              <option value="1">Hiển thị</option>
              <option value="0">Ẩn</option>
            </select>

            <select
              name="trash"
              value={formData.trash}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5"
            >
              <option value="0">Không xoá</option>
              <option value="1">Đã xoá</option>
            </select>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium shadow
            transition hover:shadow-lg active:scale-95 disabled:opacity-60"
          >
            {loading ? "Đang xử lý..." : "Cập nhật sản phẩm"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditFrom;