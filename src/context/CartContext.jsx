"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // ✅ PHẢI CÓ setCart

  // load cart
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ add
  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(i => i.product_id === product.product_id);

      if (exist) {
        return prev.map(i =>
          i.product_id === product.product_id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ❌ remove
  const removeFromCart = (product_id) => {
    setCart(prev => prev.filter(i => i.product_id !== product_id));
  };

  // ✏️ update quantity (FIX QUAN TRỌNG)
  const updateQuantity = (product_id, quantity) => {
    if (quantity < 1) return;

    setCart(prev =>
      prev.map(item =>
        item.product_id === product_id
          ? { ...item, quantity }
          : item
      )
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        setCart,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        total,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);