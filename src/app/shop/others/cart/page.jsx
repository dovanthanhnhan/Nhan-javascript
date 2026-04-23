"use client";

import CartItem from "@/components/shop/cart/CartItem";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cart, total } = useCart();

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng</h1>

      {/* Danh sách sản phẩm */}
      {cart && cart.length > 0 ? (
        cart.map((item) => (
          <CartItem key={item.product_id} item={item} />
        ))
      ) : (
        <p className="text-gray-500">Giỏ hàng trống</p>
      )}

      {/* Tổng tiền */}
      <div className="mt-6 text-lg font-semibold">
        Tổng: {total ? total.toLocaleString("vi-VN") : 0} đ
      </div>

      {/* Nút thanh toán */}
      <div className="mt-6">
        <Link
          href="/shop/others/checkout"
          className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Thanh toán
        </Link>
      </div>
    </div>
  );
}