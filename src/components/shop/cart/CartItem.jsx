"use client";

import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex items-center justify-between p-4 border rounded-xl shadow-sm bg-white mb-3 hover:shadow-md transition">

      {/* NAME */}
      <span className="font-medium text-gray-800 flex-1">
        {item.product_name}
      </span>

      {/* QUANTITY INPUT (FIX) */}
      <input
        type="number"
        value={item.quantity}
        min={1}
        onChange={(e) =>
          updateQuantity(
            item.product_id,
            Number(e.target.value)
          )
        }
        className="w-16 border rounded-lg px-2 py-1 text-center mx-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* PRICE */}
      <span className="font-semibold text-red-500 w-24 text-right">
        {item.price?.toLocaleString("vi-VN")} đ
      </span>

      {/* DELETE */}
      <div className="ml-4">
        <button
          onClick={() =>
            removeFromCart(item.product_id)
          }
          className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 active:scale-95 transition"
        >
          Xóa
        </button>
      </div>

    </div>
  );
}