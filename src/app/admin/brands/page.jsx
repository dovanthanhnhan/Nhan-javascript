"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/table/AdminTable";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

// Giả sử bạn đã tạo các hàm này trong brandService
import {
  getBrands,
  deleteBrand,
} from "@/services/brandService";

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState([]);
  const [errors, setErrors] = useState({});
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    trash: 0,
  });

  const router = useRouter();

  // Khớp chính xác với các cột trong DB của bạn
  const columns = [
    { key: "brand_id", label: "ID" },
    { key: "brand_name", label: "Tên thương hiệu" },
    { key: "alias", label: "Alias" },
    { key: "statusText", label: "Trạng thái" },
    { key: "created_at", label: "Ngày tạo" },
  ];

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      // Gọi API lấy danh sách thương hiệu
      const response = await getBrands({ trash: params.trash });

      if (response && Array.isArray(response)) {
        const formatted = response.map((item) => ({
          ...item,
          statusText: item.status === 1 ? "Hiển thị" : "Ẩn",
          // Định dạng lại ngày tháng nếu cần
          created_at: new Date(item.created_at).toLocaleDateString("vi-VN"),
        }));

        const start = (params.page - 1) * params.limit;
        const end = start + params.limit;

        setBrands(formatted.slice(start, end));
        setTotalPages(Math.ceil(formatted.length / params.limit));
      }
    } catch (e) {
      console.error("Fetch Brands Error:", e);
      setErrors({ message: "Lỗi tải dữ liệu thương hiệu 🛠️" });
    } finally {
      setLoading(false);
    }
  }, [params.page, params.limit, params.trash]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleEdit = (item) => {
    router.push(`/admin/brands/${item.brand_id}`);
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Xóa thương hiệu "${item.brand_name}"?`)) return;

    try {
      setLoading(true);
      await deleteBrand(item.brand_id);
      setSuccess("Đã chuyển thương hiệu vào thùng rác 🗑️");
      fetchData();
    } catch (e) {
      setErrors({ message: "Xóa thất bại" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          🏷️ Quản lý Thương hiệu
        </h1>

        <Link
          href="/admin/brands/create"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl shadow-sm hover:bg-indigo-700 transition"
        >
          ➕ Thêm thương hiệu
        </Link>
      </div>

      <div className="min-h-12">
        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm mb-3">
            ✅ {success}
          </div>
        )}
        {errors.message && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm mb-3">
            ❌ {errors.message}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <AdminTable
          columns={columns}
          data={brands}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
        {!loading && brands.length === 0 && (
          <div className="p-10 text-center text-slate-400">Không tìm thấy thương hiệu nào.</div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <Pagination
            totalPages={totalPages}
            params={params}
            onChangeParams={setParams}
          />
        </div>
      )}
    </div>
  );
}