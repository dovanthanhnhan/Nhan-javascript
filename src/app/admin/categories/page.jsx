"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/table/AdminTable";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

import {
  getCategories,
  deleteCategory,
} from "@/services/categoryService";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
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

  const columns = [
    { key: "cat_id", label: "ID" },
    { key: "cat_name", label: "Tên danh mục" },
    { key: "alias", label: "Alias" },
    { key: "parent_name", label: "Danh mục cha" },
    { key: "statusText", label: "Trạng thái" },
  ];

  const getStatusText = (status) => {
    return status === 1 ? "Hiển thị" : "Ẩn";
  };

  // FIX 1: Dùng useCallback để bọc fetchData, chỉ thay đổi khi params thay đổi
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      // Không reset success/errors ở đây để tránh gây trigger render thừa nếu không cần thiết
      
      const list = await getCategories({ trash: params.trash });

      if (list && Array.isArray(list)) {
        const formatted = list.map((item) => {
          const parent = list.find((c) => c.cat_id === item.parent_id);
          return {
            ...item,
            parent_name: parent ? parent.cat_name : "Không có",
            statusText: getStatusText(item.status),
          };
        });

        // Tính toán phân trang
        const start = (params.page - 1) * params.limit;
        const end = start + params.limit;

        setCategories(formatted.slice(start, end));
        setTotalPages(Math.ceil(formatted.length / params.limit));
      }
    } catch (e) {
      console.error("Fetch Error:", e);
      setErrors({ message: "Lỗi tải dữ liệu 💀" });
    } finally {
      setLoading(false);
    }
  }, [params.page, params.limit, params.trash]); // Dependency rõ ràng

  // FIX 2: useEffect giờ đây chỉ chạy khi fetchData (đã được memoized) thay đổi
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleEdit = (item) => {
    router.push(`/admin/categories/${item.cat_id}`);
  };

  const handleDelete = async (item) => {
    const confirmDelete = window.confirm(
      `Bạn có muốn xóa "${item.cat_name}" không?`
    );
    if (!confirmDelete) return;

    try {
      setLoading(true);
      setErrors({});
      await deleteCategory(item.cat_id);
      setSuccess("Xóa thành công 🗑️");
      
      // Sau khi xóa, gọi lại fetchData để cập nhật danh sách
      fetchData();
    } catch (e) {
      setErrors({ message: "Xóa thất bại" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-blue-700 flex items-center gap-2">
          📂 Quản lý danh mục
        </h1>

        <Link
          href="/admin/categories/create"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:bg-blue-700 transition active:scale-95"
        >
          ➕ Tạo danh mục
        </Link>
      </div>

      {/* ALERT SECTION */}
      <div className="min-h-12.5"> 
        {loading && (
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm animate-pulse mb-3">
            ⏳ Đang xử lý...
          </div>
        )}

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

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
        <AdminTable
          columns={columns}
          data={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
        {/* Nếu không có dữ liệu */}
        {!loading && categories.length === 0 && (
          <div className="p-10 text-center text-gray-500">
            Không có dữ liệu hiển thị.
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <div className="bg-white px-4 py-2 rounded-xl shadow border border-gray-200">
            <Pagination
              totalPages={totalPages}
              params={params}
              onChangeParams={setParams}
            />
          </div>
        </div>
      )}
    </div>
  );
}