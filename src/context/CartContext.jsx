import { createContext, useContext, useEffect, useState } from "react";
import { getBookById } from "../services/bookService";

const CartContext = createContext(null);

// الكمية المتوفرة: من حقل stock بالكتاب، وإذا ما في حقل بتكون 2
export const getStock = (id) => getBookById(id)?.stock ?? 2;

export function CartProvider({ children }) {
  const [saved, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sukun-cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("sukun-cart", JSON.stringify(saved));
  }, [saved]);

  const items = saved
    .map((i) => ({ ...i, qty: Math.min(i.qty, getStock(i.id)) }))
    .filter((i) => i.qty > 0);

  const setQty = (id, qty) =>
    setItems((list) => {
      const next = Math.min(qty, getStock(id));
      if (next < 1) return list.filter((i) => i.id !== id);
      return list.some((i) => i.id === id)
        ? list.map((i) => (i.id === id ? { ...i, qty: next } : i))
        : [...list, { id, qty: next }];
    });

  const addItem = (id) =>
    setQty(id, (items.find((i) => i.id === id)?.qty || 0) + 1);

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, addItem, setQty }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);