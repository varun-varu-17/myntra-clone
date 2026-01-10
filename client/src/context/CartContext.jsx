import { createContext, useContext, useState, useEffect } from "react";
import axios from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);        // 🔢 unique products
  const [cartItemsMap, setCartItemsMap] = useState({}); // productId -> qty

  const loadCart = async () => {
    try {
      const res = await axios.get("/cart");
      const items = res.data?.items || [];

      // ✅ COUNT EACH PRODUCT ONLY ONCE
      setCartCount(items.length);

      // map productId -> qty
      const map = {};
      items.forEach((item) => {
        map[item.productId._id] = item.qty;
      });

      setCartItemsMap(map);
    } catch {
      setCartCount(0);
      setCartItemsMap({});
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartCount,      
        cartItemsMap,   
        loadCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
