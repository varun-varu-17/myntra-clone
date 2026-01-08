import { createContext, useContext, useEffect, useState } from "react";
import axios from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const loadCart = async () => {
  if (!user) {
    setCartCount(0);
    return;
  }

  const res = await axios.get("/cart");

  if (!res.data || !res.data.items) {
    setCartCount(0);   // 🔥 FIX
  } else {
    setCartCount(res.data.items.length);
  }
};


  useEffect(() => {
    loadCart();
  }, [user]);

  return (
    <CartContext.Provider
      value={{ cartCount, loadCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
