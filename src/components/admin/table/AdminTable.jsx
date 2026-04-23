"use client";

import React from "react";
import Table from "@/components/common/Table";
import { formatCurrency } from "@/utils/formatCurrency";

export default function AdminTable({
  data = [],
  columns = [],
  onEdit,
  onDelete,
}) {
  const extendedColumns = [
    ...columns,
    { key: "action", label: "Hành động" },
  ];

  const newData = data.map((item, index) => ({
    ...item,

    _key: item.category_id || item.product_id || item.id || index,

    price: item.price ? formatCurrency(item.price) : "0 ₫",
    sale_price: item.sale_price
      ? formatCurrency(item.sale_price)
      : "0 ₫",

    price_display: (
      <div className="flex flex-col items-center">
        <span className="line-through text-gray-400 text-xs">
          {formatCurrency(item.price || 0)}
        </span>
        <span className="text-blue-600 font-semibold text-sm">
          {formatCurrency(item.sale_price || item.price || 0)}
        </span>
      </div>
    ),

    action: (
      <div className="flex justify-center gap-2">
        {/* EDIT */}
        <button
          onClick={() => onEdit && onEdit(item)}
          className="px-3 py-1 text-xs font-medium 
          bg-blue-500 text-white rounded-lg
          hover:bg-blue-600 transition duration-200
          hover:-translate-y-0.5 hover:shadow-md active:scale-95"
        >
          ✏️ Sửa
        </button>

        {/* DELETE */}
        <button
          onClick={() => onDelete && onDelete(item)}
          className="px-3 py-1 text-xs font-medium 
          bg-white text-red-500 rounded-lg border border-red-300
          hover:bg-red-50 transition duration-200
          hover:-translate-y-0.5 hover:shadow-md active:scale-95"
        >
          🗑 Xóa
        </button>
      </div>
    ),
  }));

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-blue-100">

      {/* TABLE WRAPPER */}
      <div className="overflow-x-auto rounded-xl">

        <Table
          columns={extendedColumns}
          data={newData}
          rowKey="_key"
        />

      </div>
    </div>
  );
}