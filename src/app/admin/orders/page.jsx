"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminTable from "@/components/admin/table/AdminTable";
import Pagination from "@/components/common/Pagination";

// Giả định bạn đã tạo các hàm này trong orderService
import { 
  getOrders, 
  deleteOrder 
} from "@/services/orderService"; 

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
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

  // Định nghĩa các cột dựa trên db_orders
  const columns = [
    { key: "order_id", label: "ID" },
    { key: "customer_name", label: "Khách hàng" },
    { key: "phone", label: "Điện thoại" },
    { key: "total_format", label: "Tổng tiền" },
    { key: "created_at", label: "Ngày đặt" },
    { key: "statusText", label: "Trạng thái" },
  ];

  const getStatusText = (status) => {
    switch (status) {
      case 1: return "Mới";
      case 2: return "Đang xử lý";
      case 3: return "Đã giao";
      case 0: return "Đã hủy";
      default: return "Chưa xác định";
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setErrors({});
      setSuccess("");

      // Gọi API lấy danh sách đơn hàng
      const response = await getOrders({ trash: params.trash });

      const formatted = response.map((item) => ({
        ...item,
        // Định dạng tiền tệ VND
        total_format: new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(item.total),
        statusText: getStatusText(item.status),
      }));

      // Phân trang logic client-side (giống code cũ của bạn)
      const start = (params.page - 1) * params.limit;
      const end = start + params.limit;

      setOrders(formatted.slice(start, end));
      setTotalPages(Math.ceil(formatted.length / params.limit));
    } catch (e) {
      setErrors({ message: "Lỗi tải dữ liệu đơn hàng 🛒" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  const handleEdit = (item) => {
    // Chuyển đến trang chi tiết đơn hàng
    router.push(`/admin/orders/${item.order_id}`);
  };

  const handleDelete = async (item) => {
    const confirmDelete = window.confirm(
      `Bạn có muốn xóa đơn hàng của "${item.customer_name}" không?`
    );
    if (!confirmDelete) return;

    try {
      setLoading(true);
      await deleteOrder(item.order_id);
      setSuccess("Đã chuyển đơn hàng vào thùng rác 🗑️");
      fetchData();
    } catch (e) {
      setErrors({ message: "Xóa thất bại" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-700 flex items-center gap-2">
          📦 Quản lý đơn hàng
        </h1>
      </div>

      {/* ALERT BOX */}
      <div className="space-y-3 mb-5">
        {loading && (
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm animate-pulse">
            ⏳ Đang xử lý...
          </div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm shadow-sm">
            ✅ {success}
          </div>
        )}
        {errors.message && (
          <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm shadow-sm">
            ❌ {errors.message}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <AdminTable
          columns={columns}
          data={orders}
          onEdit={handleEdit} // Thường dùng để xem chi tiết/cập nhật trạng thái
          onDelete={handleDelete}
        />
      </div>

      {/* PAGINATION */}
      <div className="mt-6 flex justify-center">
        <div className="bg-white px-4 py-2 rounded-xl shadow border border-gray-200">
          <Pagination
            totalPages={totalPages}
            params={params}
            onChangeParams={setParams}
          />
        </div>
      </div>
    </div>
  );
}