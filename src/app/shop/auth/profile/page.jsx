"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const storedUser = localStorage.getItem("user_login");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser({
        fullname: "Đỗ Văn Thành Nhân",
        email: "thanhnhan@example.com",
        phone: "0901 234 567",
        address: "123 Đường ABC, Quận 9, TP. Hồ Chí Minh",
        avatar: "https://ui-avatars.com/api/?name=Thanh+Nhan&background=0D8ABC&color=fff&size=128",
        created_at: "2024-08-30",
      });
    }
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user_login");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER PROFILE */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="h-32 bg-gradient-to-r dark:from-blue-600 dark:to-blue-400 from-blue-700 to-blue-500"></div>
          <div className="px-8 pb-8">
            <div className="relative">
              <img
                src={user?.avatar}
                alt="Avatar"
                className="w-32 h-32 rounded-full border-4 border-white absolute -top-16 shadow-md object-cover"
              />
              <div className="pt-20 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{user?.fullname}</h1>
                  <p className="text-gray-500">Thành viên từ: {user?.created_at}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition">
                    Sửa hồ sơ
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition"
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT COLUMN: CONTACT INFO */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Thông tin liên hệ</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold">Email</label>
                  <p className="text-gray-700 break-words">{user?.email}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold">Số điện thoại</label>
                  <p className="text-gray-700">{user?.phone}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold">Địa chỉ</label>
                  <p className="text-gray-700 text-sm">{user?.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: RECENT ACTIVITIES/ORDERS */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Đơn hàng gần đây</h3>
              
              {/* Giả lập danh sách đơn hàng trống */}
              <div className="text-center py-10 border-2 border-dashed border-gray-100 rounded-xl">
                <div className="text-4xl mb-3">📦</div>
                <p className="text-gray-500">Bạn chưa có đơn hàng nào.</p>
                <button 
                  onClick={() => router.push("/")}
                  className="mt-4 text-blue-600 font-medium hover:underline"
                >
                  Tiếp tục mua sắm
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Bảo mật</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                    🔑
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Đổi mật khẩu</p>
                    <p className="text-xs text-gray-500">Cập nhật mật khẩu mới để bảo mật tài khoản</p>
                  </div>
                </div>
                <span className="text-gray-400 text-xl">›</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;