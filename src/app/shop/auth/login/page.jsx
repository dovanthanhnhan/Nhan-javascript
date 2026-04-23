import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";
import React from "react";

export default function Page() {
  return (
    <div>
      <LoginForm />

      <div className="mt-4 text-center">
        <p>Bạn chưa có tài khoản?</p>

        <Link
          href="/shop/auth/register"
          className="text-blue-600 hover:underline"
        >
          Đăng ký thành viên
        </Link>
      </div>
    </div>
  );
}