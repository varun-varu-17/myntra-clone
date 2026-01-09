import {
  Box,
  Button,
  Typography,
  Snackbar,
  Paper,
  Stack,
  Divider,
} from "@mui/material";
import axios from "../../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { loadCart } = useCart();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    axios.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  const addToCart = async () => {
    if (!user) return navigate("/login");

    await axios.post("/cart", {
      productId: product._id,
    });

    await loadCart(); // 🔥 update navbar
    setOpen(true);
  };

  if (!product) return null;

  return (
    <Box maxWidth={1100} mx="auto" p={3}>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
          
          {/* PRODUCT IMAGE */}
          <Box
            flex={1}
            sx={{
              bgcolor: "#f5f5f5",
              borderRadius: 2,
              minHeight: 360,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              color: "#888",
            }}
          >
            Product Image
          </Box>

          {/* PRODUCT INFO */}
          <Box flex={1}>
            <Typography variant="h5" fontWeight={700}>
              {product.title}
            </Typography>

            <Typography color="text.secondary" mt={1}>
              Best quality product with premium finish
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Stack direction="row" spacing={2} alignItems="center">
              <Typography fontSize={24} fontWeight={700}>
                ₹{product.price}
              </Typography>

              <Typography
                sx={{
                  textDecoration: "line-through",
                  color: "text.secondary",
                }}
              >
                ₹{product.price + 300}
              </Typography>

              <Typography color="success.main" fontWeight={600}>
                40% OFF
              </Typography>
            </Stack>

            <Typography
              mt={1}
              fontSize={13}
              color="success.main"
              fontWeight={600}
            >
              inclusive of all taxes
            </Typography>

            {/* ADD TO CART */}
            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 4,
                py: 1.6,
                fontWeight: 700,
                fontSize: 16,
                backgroundColor: "#ff3f6c",
                "&:hover": {
                  backgroundColor: "#e73362",
                },
              }}
              onClick={addToCart}
            >
              ADD TO BAG
            </Button>

            <Button
              fullWidth
              variant="outlined"
              sx={{
                mt: 1.5,
                py: 1.4,
                fontWeight: 600,
              }}
              onClick={() => navigate("/cart")}
            >
              GO TO BAG
            </Button>
          </Box>
        </Stack>
      </Paper>

      {/* SNACKBAR */}
      <Snackbar
        open={open}
        autoHideDuration={2000}
        message="Added to bag"
        onClose={() => setOpen(false)}
      />
    </Box>
  );
}
