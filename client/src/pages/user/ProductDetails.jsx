import {
  Box,
  Button,
  Typography,
  Snackbar,
  Paper,
  Stack,
  Divider,
  Chip,
} from "@mui/material";
import axios from "../../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState(false);

  const { user } = useAuth();
  const { cartItemsMap, loadCart } = useCart();
  const navigate = useNavigate();

  /* FETCH PRODUCT */
  useEffect(() => {
    axios.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return null;

  /* CART CHECK */
  const qtyInCart = cartItemsMap[product._id] || 0;
  const isInCart = qtyInCart > 0;

  /* ADD TO CART */
  const addToCart = async () => {
    if (!user) return navigate("/login");
    if (adding || isInCart) return;

    setAdding(true);
    try {
      await axios.post("/cart", {
        productId: product._id,
      });
      await loadCart();
      setOpen(true);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  const productImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : null;

  return (
    <Box sx={{ backgroundColor: "#fafafa", minHeight: "100vh", py: 4 }}>
      <Box maxWidth={1100} mx="auto" px={2}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: 4,
            backgroundColor: "#fff",
          }}
        >
          <Stack direction={{ xs: "column", md: "row" }} spacing={5}>
            
            {/* IMAGE SECTION */}
            <Box
              flex={1}
              sx={{
                bgcolor: "#f7f7f7",
                borderRadius: 3,
                height: 380,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {productImage ? (
                <img
                  src={productImage}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              ) : (
                <Typography color="text.secondary">
                  No Image Available
                </Typography>
              )}
            </Box>

            {/* DETAILS SECTION */}
            <Box flex={1}>
              <Typography
                variant="h4"
                fontWeight={700}
                lineHeight={1.3}
              >
                {product.title}
              </Typography>

              <Stack direction="row" spacing={1} mt={1}>
                <Chip label={product.brand} size="small" />
                <Chip label={product.category} size="small" />
              </Stack>

              <Divider sx={{ my: 3 }} />

              {/* PRICE */}
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography fontSize={28} fontWeight={700}>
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
                mt={0.5}
                fontSize={13}
                color="success.main"
                fontWeight={600}
              >
                Inclusive of all taxes
              </Typography>

              {/* ACTION BUTTONS */}
              <Stack spacing={1.5} mt={4}>
                <Button
                  fullWidth
                  size="large"
                  variant="contained"
                  disabled={adding || isInCart}
                  sx={{
                    py: 1.6,
                    fontWeight: 700,
                    fontSize: 15,
                    borderRadius: 2,
                    backgroundColor: isInCart
                      ? "#cfcfcf"
                      : "#ff3f6c",
                    "&:hover": {
                      backgroundColor: isInCart
                        ? "#cfcfcf"
                        : "#e73362",
                    },
                  }}
                  onClick={addToCart}
                >
                  {isInCart
                    ? `ALREADY IN CART (Qty: ${qtyInCart})`
                    : adding
                    ? "ADDING TO BAG..."
                    : "ADD TO BAG"}
                </Button>

                <Button
                  fullWidth
                  size="large"
                  variant="outlined"
                  sx={{
                    py: 1.4,
                    fontWeight: 600,
                    borderRadius: 2,
                  }}
                  onClick={() => navigate("/cart")}
                >
                  GO TO BAG
                </Button>
              </Stack>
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
    </Box>
  );
}
