"use client";

import ProductList from "@/components/shop/product/ProductList";
import { getCategories } from "@/services/categoryService";
import { getProducts } from "@/services/productService";
import { useEffect, useState } from "react";
import Pagination from "@/components/common/Pagination";
import CategoryMenu from "@/components/shop/product/CategoryMenu";
import Search from "@/components/shop/product/Search";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    trash: 0,
    status: 1,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        console.log("PARAMS:", params);
        const data = await getProducts(params);
        console.log("PRODUCT API:", data);

        setProducts(
          Array.isArray(data?.data)
            ? data.data
            : data?.data?.data || []
        );

        setTotalPages(
          data?.totalPages ||
          data?.meta?.last_page ||
          data?.last_page ||
          1
        );

        const data1 = await getCategories();
        console.log("API CATEGORY RAW:", data1);

        setCategories(
          Array.isArray(data1)
            ? data1
            : data1?.data || data1?.data?.data || []
        );

      } catch (e) {
        console.log("ERROR:", e);
        setErrors({ message: "Lỗi load dữ liệu!" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params]);

  return (
    <div>

      {errors?.message && (
        <div className="mb-4 p-3 rounded-lg bg-red-100 text-red-700 border border-red-300">
          {errors.message}
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">

        <div className="col-span-1 space-y-4">

          <div className="bg-white rounded-xl shadow-md p-4">
            {loading ? "Loading..." : (
              <Search setParams={setParams} params={params} />
            )}
          </div>

          {loading ? "Loading..." : (
            <CategoryMenu
              categories={categories}
              setParams={setParams}
              params={params}
            />
          )}

        </div>

        
        <div className="col-span-3">
          {loading ? (
            "Loading..."
          ) : (
            <ProductList products={products}  title="Danh sanh san pham"/>
          )}

          {!loading && (
            <Pagination
              totalPages={totalPages}
              params={params}
              onChangeParams={setParams}
            />
          )}
        </div>

      </div>
    </div>
  );
}