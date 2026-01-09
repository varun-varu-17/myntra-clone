import { createContext, useContext, useState, useEffect } from "react";
import axios from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const loadCart = async () => {
    try {
      const res = await axios.get("/cart");
      const count = res.data.items.reduce(
        (sum, item) => sum + item.qty,
        0
      );
      setCartCount(count);
      console.log(count);
      
    } catch {
      setCartCount(0);
    }
  };

  useEffect(() => {
    loadCart(); // 🔥 auto-load on app start
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, loadCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
