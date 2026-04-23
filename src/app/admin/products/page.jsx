"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/table/AdminTable";
import { getProducts, deleteProduct } from "@/services/productService";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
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
    { key: "product_id", label: "ID" },
    { key: "product_name", label: "Tên sản phẩm" },
    { key: "price", label: "Giá" },
    { key: "sale_price", label: "Giá sale" },
  ];

  const fetchData = async () => {
    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      const data = await getProducts(params);

      setProducts(data.data);
      setTotalPages(data.totalPage);
    } catch (e) {
      setErrors({ message: e?.message || "Lỗi tải dữ liệu" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  // EDIT
  const handleEdit = (product) => {
    router.push(`/admin/products/${product.product_id}`);
  };

  // DELETE
  const handleDelete = async (product) => {
    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa "${product.product_name}" không?`
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      await deleteProduct(product.product_id);

      setSuccess("Xóa sản phẩm thành công!");
      fetchData();
    } catch (error) {
      setErrors({ message: "Xóa thất bại!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          📦 Danh sách sản phẩm
        </h1>

        <Link
          href="/admin/products/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow
          hover:bg-blue-700 hover:shadow-lg transition duration-200"
        >
          ➕ Tạo sản phẩm
        </Link>
      </div>

      {/* ALERT */}
      <div className="space-y-2 mb-4">

        {loading && (
          <div className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm animate-pulse">
            Đang tải dữ liệu...
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm">
            {success}
          </div>
        )}

        {errors.message && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm">
            {errors.message}
          </div>
        )}

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
        <AdminTable
          columns={columns}
          data={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* PAGINATION */}
      <div className="mt-6 flex justify-center">
        <Pagination
          totalPages={totalPages}
          params={params}
          onChangeParams={setParams}
        />
      </div>
    </div>
  );
}