"use client";

import { useState } from "react";
import { login, me } from "@/services/authService"; // 👈 thêm me
import { validateLogin } from "@/utils/validators";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";

export default function LoginForm() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const { setUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateErrors = validateLogin({
      username,
      pass,
    });

    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {
      setLoading(true);

      // 🔥 1. LOGIN
      const res = await login({
        username,
        pass,
      });

      // 🔥 2. LẤY USER ĐẦY ĐỦ
      const fullUser = await me();

      console.log("FULL USER:", fullUser); // debug

      // 🔥 3. LƯU USER CHUẨN
      setUser(fullUser);
      localStorage.setItem("user", JSON.stringify(fullUser));

      setSuccess("Đăng nhập thành công!");

      // 🔥 4. REDIRECT
      setTimeout(() => {
        if (fullUser?.user_type === "admin") {
          router.push("/admin");
        } else {
          router.push("/shop");
        }
      }, 1000);

    } catch (e) {
      setErrors({
        message: e.response?.data?.message || e.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "8px"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Đăng nhập
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        <input
          placeholder="Username"
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ddd" }}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        {errors.username && (
          <p style={{ color: "red", fontSize: "12px" }}>
            {errors.username}
          </p>
        )}

        <input
          type="password"
          placeholder="Password"
          style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ddd" }}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        {errors.pass && (
          <p style={{ color: "red", fontSize: "12px" }}>
            {errors.pass}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {loading ? "Đang xử lý..." : "Đăng nhập"}
        </button>

        {errors.message && (
          <p style={{ color: "red", textAlign: "center" }}>
            {errors.message}
          </p>
        )}

        {success && (
          <p style={{ color: "green", textAlign: "center" }}>
            {success}
          </p>
        )}
      </form>
    </div>
  );
} 