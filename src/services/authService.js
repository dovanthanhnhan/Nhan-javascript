import axiosInstance from "@/lib/axiosInstance";

// ===============================
// 2.1 REGISTER - ĐÃ FIX LỖI
// ===============================
export const register = async (data) => {
    try {
        let res = await axiosInstance.post("/auth/register", data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại";
        throw new Error(message); 
    }
};

// ===============================
// 2.2 LOGIN - ĐÃ TỐI ƯU
// ===============================
export const login = async (data) => {
    try {
        let res = await axiosInstance.post("/auth/login", data);

        const token = res.data?.token;
        const user = res.data?.user;

        if (!token) {
            throw new Error("Không nhận được quyền truy cập từ hệ thống");
        }

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Đăng nhập thất bại";
        throw new Error(message);
    }
};

// ===============================
// 2.3 ME (lấy user hiện tại)
// ===============================
export const me = async () => {
    try {
        let res = await axiosInstance.get("/auth/me");
        return res.data;
    } catch (error) {
        return null; // Trả về null thay vì crash trang
    }
};

// ===============================
// 2.4 PROFILE (lấy theo ID)
// ===============================
export const profile = async (id) => {
    let res = await axiosInstance.get(`/auth/profile/${id}`);
    return res.data;
};

// ===============================
// 2.5 UPDATE PROFILE
// ===============================
export const updateProfile = async (data) => {
    try {
        let res = await axiosInstance.put("/auth/profile", data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Không thể cập nhật hồ sơ";
        throw new Error(message);
    }
};

// ===============================
// 2.6 CHANGE PASSWORD
// ===============================
export const changePassword = async (data) => {
    try {
        let res = await axiosInstance.put("/auth/change-password", data);
        return res.data;
    } catch (error) {
        const message = error.response?.data?.message || "Đổi mật khẩu thất bại";
        throw new Error(message);
    }
};

// ===============================
// 2.7 LOGOUT
// ===============================
export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // Dùng replace để tránh người dùng bấm back lại trang profile
    window.location.replace("/shop/auth/login");
};
