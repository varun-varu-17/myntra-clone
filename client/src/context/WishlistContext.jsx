import { createContext, useContext, useEffect, useState } from "react";
import axios from "../api/axios";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistCount, setWishlistCount] = useState(0);

  const loadWishlist = async () => {
    if (!user) {
      setWishlistCount(0);
      return;
    }

    const res = await axios.get("/wishlist");
    setWishlistCount(res.data.products.length);
  };

  useEffect(() => {
    loadWishlist();
  }, [user]);

  return (
    <WishlistContext.Provider
      value={{ wishlistCount, loadWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
