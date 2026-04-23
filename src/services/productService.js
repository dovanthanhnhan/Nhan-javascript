
import axiosInstance from "@/lib/axiosInstance";


const getAuthConfig = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data", 
    },
  };
};

// =============================== 
// 1. Lấy danh sách sản phẩm  
// =============================== 
export const getProducts = async (params = {}) => { 
  const res = await axiosInstance.get("/products", { 
    params: params 
  }); 

  console.log("API RAW:", res.data);
   console.log("API RAW: total", res.data.totalPage);
  return {
    data: res.data.data || res.data || [],
    totalPages: res.data.totalPage || 1,
  };
};

// ===============================
// 2. Lấy chi tiết sản phẩm
// ===============================
export const getProductById = async (id) => {
  const res = await axiosInstance.get(`/products/${id}`);
  return res.data;
};

// ===============================
// 3. Tạo sản phẩm mới
// ===============================
export const createProduct = async (data) => {
  const res = await axiosInstance.post(
    "/products",
    data,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    }
  );
  return res.data;
};

// ===============================
// 4. Cập nhật sản phẩm
// ===============================
export const updateProduct = async (id, data) => {
  const res = await axiosInstance.put(
    `/products/${id}`, // 🔥 đổi sang PUT
    data
  );
  return res.data;
};

// ===============================
// 5. Xoá sản phẩm (soft delete)
// ===============================
export const deleteProduct = async (id) => {
  const res = await axiosInstance.delete(
    `/products/${id}`,
    getAuthConfig() // ✅ THÊM TOKEN
  );
  return res.data;
};

// ===============================
// 6. Lấy sản phẩm mới
// ===============================
export const getNewProducts = async (limit = 4) => {
  const res = await axiosInstance.get("/products/new", {
    params: { limit }
  });
  return res.data;
};

export const getHotProducts = async (limit = 4) => {
  const res = await axiosInstance.get("/products/hot", {
    params: { limit }
  });
  return res.data;
};

// ===============================
// 7. Lấy sản phẩm bán chạy
// ===============================
export const getBestSellerProducts = async (limit = 5) => {
  const res = await axiosInstance.get("/products/bestseller", {
    params: { limit }
  });
  return res.data;
};

// ===============================
// 8. Lấy sản phẩm liên quan
// ===============================
export const getRelatedProducts = async (id, limit = 5) => {
  const res = await axiosInstance.get(`/products/related/${id}`, {
    params: { limit }
  });
  return res.data;
};

// Lấy 1 thương hiệu theo ID để sửa
export const getBrandById = async (id) => {
  const res = await axiosInstance.get(`/brands/${id}`);
  return res.data;
};

// Cập nhật dữ liệu thương hiệu
export const updateBrand = async (id, payload) => {
  const res = await axiosInstance.put(`/brands/${id}`, payload);
  return res.data;
};