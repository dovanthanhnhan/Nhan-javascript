"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-1 hover:scale-105 p-4">
      
    
      <Link href={`/shop/products/`+ product.product_id}>
        <img
          src={process.env.NEXT_PUBLIC_IMG_URL + product.image} alt = {product.name}
          className="w-full h-48 object-cover rounded-lg cursor-pointer"
        />

        <h3 className="mt-3 font-semibold text-lg line-clamp-2 cursor-pointer">
          {product.product_name}
        </h3>
      </Link>

      <p className="text-red-500 font-bold">
        {product.price.toLocaleString()}đ
      </p>

      {/* Add to cart */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
        className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
      >
        Thêm vào giỏ
      </button>
    </div>
  );
}