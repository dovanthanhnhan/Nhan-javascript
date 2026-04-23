"use client";

import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product }) { 
  const { addToCart } = useCart();

  if (!product) {
    return <p className="text-center p-6">Không có sản phẩm</p>;
  }

  return (
    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 p-6 bg-white shadow rounded-xl">
      
      {/* Image */}
      <img
        src={process.env.NEXT_PUBLIC_IMG_URL + product.image}
        alt={product.product_name}
        className="w-full rounded-lg"
      />

      {/* Info */}
      <div>
        <h2 className="text-3xl font-bold mb-4">
          {product.product_name}
        </h2>

        <p className="text-red-500 text-2xl font-semibold mb-4">
          {product.price?.toLocaleString()}đ
        </p>

        <p className="text-gray-600 mb-6">
          Danh mục: {product.category?.name || product.category}
        </p>

        {/* Add to cart */}
        <button onClick={() => addToCart(product)} className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition">
          🛒 Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
}