"use client";

import { useState, useEffect } from "react";
import { validateRegister } from "@/utils/validators";
import { register } from "@/services/authService";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm_password, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // Tự động xóa thông báo lỗi/thành công sau 5 giây để tránh rối giao diện
  useEffect(() => {
    if (success || errors.message) {
      const timer = setTimeout(() => {
        setSuccess("");
        setErrors((prev) => ({ ...prev, message: "" }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success, errors.message]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // Reset lỗi trước khi submit
    setSuccess("");

    const validateErrors = validateRegister({
      username,
      fullname,
      email,
      pass,
      confirm_password
    });

    if (Object.keys(validateErrors).length > 0) {
      setErrors(validateErrors);
      return;
    }

    try {
      setLoading(true);

      // Gửi dữ liệu đăng ký
      const res = await register({
        username,
        fullname,
        email,
        pass: pass   // 👈 sửa chỗ này
      });

      // Kiểm tra nếu response trả về có lỗi (tùy vào cấu trúc authService của bạn)
      if (res?.error) {
        throw new Error(res.message || "Đăng ký thất bại");
      }

      setSuccess("Đăng ký thành công! Đang chuyển hướng...");

      setTimeout(() => {
        router.push("/shop/auth/login");
      }, 2000);

    } catch (err) {
      // Bắt lỗi từ server hoặc lỗi mạng
      setErrors({ message: err.message || "Không thể kết nối đến máy chủ" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-5"
      >
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Đăng ký
        </h2>

        <div className="space-y-1">
          <input
            placeholder="Tên đăng nhập (username)"
            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${errors.username ? "border-red-500 ring-red-200" : "border-gray-300 focus:ring-indigo-500"
              }`}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && <p className="text-red-500 text-xs">{errors.username}</p>}
        </div>

        <div className="space-y-1">
          <input
            placeholder="Họ và tên"
            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${errors.fullname ? "border-red-500 ring-red-200" : "border-gray-300 focus:ring-indigo-500"
              }`}
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
          {errors.fullname && <p className="text-red-500 text-xs">{errors.fullname}</p>}
        </div>

        <div className="space-y-1">
          <input
            type="email"
            placeholder="Email"
            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${errors.email ? "border-red-500 ring-red-200" : "border-gray-300 focus:ring-indigo-500"
              }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
        </div>

        <div className="space-y-1">
          <input
            type="password"
            placeholder="Mật khẩu"
            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${errors.pass ? "border-red-500 ring-red-200" : "border-gray-300 focus:ring-indigo-500"
              }`}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          {errors.pass && <p className="text-red-500 text-xs">{errors.pass}</p>}
        </div>

        <div className="space-y-1">
          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 transition ${errors.confirm_password ? "border-red-500 ring-red-200" : "border-gray-300 focus:ring-indigo-500"
              }`}
            value={confirm_password}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirm_password && <p className="text-red-500 text-xs">{errors.confirm_password}</p>}
        </div>

        {/* Khu vực hiển thị lỗi Server hoặc Thành công */}
        <div className="min-h-[24px]">
          {errors.message && (
            <p className="text-red-500 text-sm text-center animate-pulse">
              {errors.message}
            </p>
          )}
          {success && (
            <p className="text-green-500 text-sm text-center">
              {success}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition active:scale-[0.98] disabled:bg-indigo-300 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
              Đang đăng ký...
            </span>
          ) : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}
