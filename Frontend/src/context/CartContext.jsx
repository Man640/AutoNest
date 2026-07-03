import { createContext, useContext, useState, useEffect } from "react";
import { cartAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart,    setCart]    = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) fetchCart();
    else setCart({ items: [], totalAmount: 0 });
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await cartAPI.get();
      setCart(res.data.cart);
    } catch { /* silent */ }
  };

  const addToCart = async (item) => {
    setLoading(true);
    try {
      const res = await cartAPI.add(item);
      setCart(res.data.cart);
    } finally { setLoading(false); }
  };

  const updateQty   = async (id, qty)  => { const res = await cartAPI.updateQty(id, qty); setCart(res.data.cart); };
  const removeItem  = async (id)       => { const res = await cartAPI.remove(id);          setCart(res.data.cart); };
  const clearCart   = async ()         => { await cartAPI.clear(); setCart({ items: [], totalAmount: 0 }); };
  const itemCount   = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, loading, itemCount, addToCart, updateQty, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);