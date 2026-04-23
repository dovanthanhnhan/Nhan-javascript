import axiosInstance from "@/lib/axiosInstance";

export const getBrands = async (params = {}) => {
  let res = await axiosInstance.get("/brands", { params });
  return res.data;
};

export const getBrandById = async (id) => {
  let res = await axiosInstance.get(`/brands/${id}`);
  return res.data;
};

export const createBrand = async (data) => {
  let res = await axiosInstance.post("/brands", data);
  return res.data;
};

export const updateBrand = async (id, data) => {
  let res = await axiosInstance.put(`/brands/${id}`, data);
  return res.data;
};

export const deleteBrand = async (id) => {
  let res = await axiosInstance.delete(`/brands/${id}`);
  return res.data;
};