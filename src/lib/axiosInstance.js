import axios from "axios";

const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    timeout: 10000,
});

// LOG API URL (OK)
if (typeof window !== "undefined") {
    console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
}

// 1. REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
    (config) => {

        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");

            console.log("TOKEN:", token);

            // CHỈ GẮN KHI CÓ TOKEN
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// 2. RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            "Lỗi kết nối đến máy chủ";

        return Promise.reject(new Error(message));
    }
);

export default axiosInstance;