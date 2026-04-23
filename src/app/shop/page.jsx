// import CategorySelect from "@/components/common/CategorySelect";
// import Select from "@/components/common/Select";
"use client";
import ProductList from "@/components/shop/product/ProductList";
import { getNewProducts, getBestSellerProducts, getHotProducts} from "@/services/productService";
import { useEffect, useState } from "react";

export default function Page() {
  // const data = [
  //     { id: 1, name: "HOA TƯƠI" },
  //     { id: 2, name: "HOA CẮT CÀNH" }
  // ];
  const [newProducts, setNewProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  //GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getNewProducts();
        setNewProducts(data);
        
      } catch (e) {
        setErrors({
          message: e?.response?.data?.message || e?.message || "Có lỗi xảy ra",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

    //GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data1 = await getBestSellerProducts();
        setBestSellerProducts(data1);
        
      } catch (e) {
        setErrors({
          message: e?.response?.data?.message || e?.message || "Có lỗi xảy ra",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

    //GỌI API LẤY DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data2 = await getHotProducts();
        setHotProducts(data2);
        console.log(data2);
        
      } catch (e) {
        setErrors({
          message: e?.response?.data?.message || e?.message || "Có lỗi xảy ra",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* {errors?.message && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-700 border border-red-300">
          {errors.message}
        </div>
      )} */}
      <ProductList products={newProducts} title={"Sản phẩm MỚI"} />
      <ProductList products={bestSellerProducts} title={"Sản phẩm BÁN CHẠY"} />
      {/* <ProductList products={hotProducts} title={"Sản phẩm HOT"} /> */}
    </div>
  );
}