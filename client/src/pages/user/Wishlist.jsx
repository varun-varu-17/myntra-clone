import {
  Box,
  Typography,
  Grid,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../../components/user/ProductCard";
import { useWishlist } from "../../context/WishlistContext";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const { loadWishlist } = useWishlist();

  // Load wishlist from DB
  const fetchWishlist = async () => {
    const res = await axios.get("/wishlist");
    setWishlist(res.data.products);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Remove item from wishlist
  const removeFromWishlist = async (productId) => {
    await axios.post("/wishlist", { productId }); // toggle remove
    setWishlist((prev) =>
      prev.filter((p) => p._id !== productId)
    );
    loadWishlist(); // 🔥 update navbar count
  };

  // Empty state
  if (wishlist.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h6">
          Your wishlist is empty ❤️
        </Typography>
        <Typography color="text.secondary">
          Save your favourite items here
        </Typography>
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h6" mb={2}>
        My Wishlist ({wishlist.length})
      </Typography>

      <Grid container spacing={3}>
        {wishlist.map((product) => (
          <Grid item xs={6} md={3} key={product._id}>
            <Box>
              {/* Product Card */}
              <ProductCard product={product} />

              {/* REMOVE BUTTON */}
              <Button
                fullWidth
                size="small"
                color="error"
                sx={{ mt: 1 }}
                onClick={() =>
                  removeFromWishlist(product._id)
                }
              >
                Remove
              </Button>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
