"use client";

import { useAuth } from "@/context/AuthProvider";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();

  // 👇 DEBUG (có thể xoá sau)
  console.log("USER:", user);

  useEffect(() => {
    if (!user) {
      router.push("/shop/auth/login");
    }
  }, [user]);

  if (!user) return <p>Đang kiểm tra đăng nhập...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        🎯 Thông tin tài khoản
      </h1>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-sm text-left">
          
          {/* Header */}
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Chức vụ</th>
              <th className="px-4 py-3">Ngày tạo</th>
              <th className="px-4 py-3">Cập nhật</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            <tr className="border-t hover:bg-gray-50">
              
              {/* ID */}
              <td className="px-4 py-3">
                {user.id || user.user_id || "-"}
              </td>

              {/* Username */}
              <td className="px-4 py-3">
                {user.username || "-"}
              </td>

              {/* Role */}
              <td className="px-4 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    (user.user_type || user.role) === "admin"
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {user.user_type || user.role || "-"}
                </span>
              </td>

              {/* Created */}
              <td className="px-4 py-3">
                {formatDate(
                  user.created_at || user.createdAt || user.created
                )}
              </td>

              {/* Updated */}
              <td className="px-4 py-3">
                {formatDate(
                  user.updated_at || user.updatedAt || user.updated
                )}
              </td>

            </tr>
          </tbody>

        </table>
      </div>
    </div>
  );
}

/* format date */
function formatDate(date) {
  if (!date) return "-";
  return new Date(date).toLocaleString("vi-VN");
}