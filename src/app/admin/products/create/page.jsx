"use client";

import { useState } from "react";
import React from "react";
import { createProduct } from "@/services/productService";
import CategorySelect from "@/components/common/CategorySelect";
import UploadSingleFile from "@/components/admin/Upload";

const CreateFrom = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: 1,
    brand_id: 1,
    detail: "",
    price: "",
    sale_price: "",
    image: "",
    launch_date: "",
    tag: "",
    summary: "",
    status: 1,
    trash: 0,
    view: 50,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    let newValue = value;

    if (type === "file") {
      newValue = files[0];
    } else if (
      type === "number" ||
      name === "cat_id" ||
      name === "brand_id" ||
      name === "status" ||
      name === "trash" ||
      name === "view"
    ) {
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

      const form = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key === "image") {
          if (formData.image instanceof File) {
            form.append("image", formData.image);
          } else if (formData.image) {
            form.append("image", formData.image);
          }
        } else if (key === "launch_date") {
          const date = formData.launch_date
            ? formData.launch_date.replace("T", " ") + ":00"
            : new Date().toISOString().slice(0, 19).replace("T", " ");

          form.append("launch_date", date);
        } else if (key === "tag") {
          form.append("tag", formData.tag || "default");
        } else {
          form.append(key, formData[key] ?? "");
        }
      });

      await createProduct(form);

      setSuccess("Tạo sản phẩm thành công!");
      setErrors({});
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

  const handleUploadSuccess = (fileName) => {
    setFormData((prev) => ({
      ...prev,
      image: fileName,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10 px-4">

      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          ➕ Thêm sản phẩm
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

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}
          <input
            name="product_name"
            placeholder="Tên sản phẩm"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={formData.product_name}
            onChange={handleChange}
          />

          {/* ALIAS */}
          <input
            name="alias"
            placeholder="Alias"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={formData.alias}
            onChange={handleChange}
          />

          {/* CATEGORY */}
          <CategorySelect
            name="cat_id"
            value={formData.cat_id}
            onChange={handleChange}
          />

          {/* BRAND */}
          <select
            name="brand_id"
            value={formData.brand_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="1">DALAT HASFRAM</option>
            <option value="2">UNIFARM</option>
          </select>

          {/* DETAIL */}
          <textarea
            name="detail"
            placeholder="Mô tả"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.detail}
            onChange={handleChange}
          />

          {/* PRICE */}
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="price"
              placeholder="Giá"
              className="border border-gray-300 rounded-lg p-2.5 
              focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.price}
              onChange={handleChange}
            />

            <input
              type="number"
              name="sale_price"
              placeholder="Giá KM"
              className="border border-gray-300 rounded-lg p-2.5 
              focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.sale_price}
              onChange={handleChange}
            />
          </div>

          {/* IMAGE */}
          <input
            name="image"
            placeholder="Link ảnh"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.image || ""}
            onChange={handleChange}
          />

          <UploadSingleFile onUploadSuccess={handleUploadSuccess} />

          {formData.image && typeof formData.image === "string" && (
            <img
              src={formData.image}
              className="w-32 mt-2 rounded-lg border shadow-sm"
            />
          )}

          {/* DATE */}
          <input
            type="datetime-local"
            name="launch_date"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.launch_date}
            onChange={handleChange}
          />

          {/* TAG */}
          <input
            name="tag"
            placeholder="Tag"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.tag}
            onChange={handleChange}
          />

          {/* SUMMARY */}
          <textarea
            name="summary"
            placeholder="Mô tả ngắn"
            className="w-full border border-gray-300 rounded-lg p-2.5 
            focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.summary}
            onChange={handleChange}
          />

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 
            text-white py-2.5 rounded-lg font-medium shadow
            transition duration-200
            hover:shadow-lg active:scale-95"
          >
            {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateFrom;