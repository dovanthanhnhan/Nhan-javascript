"use client";

import ProductDetail from "@/components/shop/product/ProductDetail";
import { useEffect, useState } from "react";
import { getProductById } from "@/services/productService";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (e) {
        console.error("ERROR:", e);
        setError("Lỗi load dữ liệu!");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        Trang chi tiết sản phẩm {id}
      </h2>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 border border-red-300">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="p-4 text-center text-gray-500">
          Đang tải sản phẩm...
        </div>
      )}

      {/* Data */}
      {!loading && product && (
        <ProductDetail product={product} />
      )}
    </div>
  );
}