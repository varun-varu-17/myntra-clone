import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import { useWishlist } from "../../context/WishlistContext";


export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const { loadWishlist } = useWishlist();


  // OPTIONAL: check if product is already in wishlist
  useEffect(() => {
    if (!user) return;
    axios.get("/wishlist").then((res) => {
      const exists = res.data.products.some(
        (p) => p._id === product._id
      );
      setLiked(exists);
    });
  }, [user, product._id]);

  const toggleWishlist = async (e) => {
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    await axios.post("/wishlist", {
      productId: product._id,
    });

    setLiked(!liked);
    loadWishlist(); // 🔥 update navbar count
  };


  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 0,
        boxShadow: "none",
        cursor: "pointer",
        "&:hover img": {
          transform: "scale(1.04)",
        },
      }}
      onClick={() => navigate(`/product/${product._id}`)}
    >
      {/* ❤️ Wishlist Button */}
      <IconButton
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          backgroundColor: "#fff",
          zIndex: 1,
        }}
        onClick={toggleWishlist}
      >
        {liked ? (
          <FavoriteIcon color="error" />
        ) : (
          <FavoriteBorderIcon />
        )}
      </IconButton>

      {/* Product Image */}
      <CardMedia
        component="img"
        height="280"
        image={product.images?.[0]}
        sx={{ transition: "0.3s ease" }}
      />

      {/* Product Info */}
      <CardContent sx={{ px: 0 }}>
        <Typography fontWeight={700} fontSize={14}>
          {product.brand}
        </Typography>

        <Typography
          fontSize={13}
          color="text.secondary"
          noWrap
        >
          {product.title}
        </Typography>

        <Typography fontWeight={700} mt={0.5}>
          ₹{product.price}
        </Typography>
      </CardContent>
    </Card>
  );
}
