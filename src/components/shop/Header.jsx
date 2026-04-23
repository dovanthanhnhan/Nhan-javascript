"use client";

import { useCart } from "@/context/CartContext";
import Userinfo from "../auth/userinfo";
import Menu from "./Menu";
import { shopMenu } from "@/data/menu";
import Link from "next/link";

export default function Header() {
  const { totalItems } = useCart();
  const { cart } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-pink-500 cursor-pointer">
          🐻 Tiệm của <span className="text-gray-800">Gấu</span>
        </h1>

        {/* Menu */}
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Menu />
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">

          

          {/* Cart */}
          <Link href="/shop/others/cart" className="relative cursor-pointer group">
            <span className="text-2xl group-hover:scale-110 transition">
              🛒({totalItems})
            </span>

            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-1.5 rounded-full">
              {cart.length}
            </span>
          </Link>

          <Userinfo />
        </div>
      </div>
    </header>
  );
}