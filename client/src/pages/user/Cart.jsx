import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Stack,
  IconButton,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const { loadCart } = useCart();
  const navigate = useNavigate();

  const fetchCart = async () => {
    const res = await axios.get("/cart");
    setCart(res.data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQty = async (productId, qty) => {
    if (qty < 1) return;

    await axios.put("/cart/qty", { productId, qty });
    await fetchCart();
    await loadCart();
  };

  const removeFromCart = async (productId) => {
    await axios.delete(`/cart/${productId}`);
    await fetchCart();
    await loadCart();
  };

  if (!cart || cart.items.length === 0) {
    return (
      <Box p={6} textAlign="center">
        <Typography variant="h6">Your bag is empty</Typography>
        <Typography color="text.secondary" mt={1}>
          Add items to start shopping
        </Typography>
        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={() => navigate("/products")}
        >
          Start Shopping
        </Button>
      </Box>
    );
  }

  const total = cart.items.reduce(
    (sum, i) => sum + i.productId.price * i.qty,
    0
  );

  return (
    <Box maxWidth={1100} mx="auto" p={3}>
      <Typography variant="h6" fontWeight={700} mb={3}>
        My Bag ({cart.items.length} items)
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
        {/* LEFT – CART ITEMS */}
        <Box flex={2}>
          {cart.items.map((item) => (
            <Paper
              key={item._id}
              sx={{
                p: 2.5,
                mb: 2,
                borderRadius: 2,
              }}
            >
              <Stack direction="row" spacing={2}>
                {/* IMAGE PLACEHOLDER */}
                <Box
                  sx={{
                    width: 100,
                    height: 120,
                    bgcolor: "#f5f5f5",
                    borderRadius: 1,
                  }}
                />

                <Box flex={1}>
                  <Typography fontWeight={600}>
                    {item.productId.title}
                  </Typography>

                  <Typography color="text.secondary" mt={0.5}>
                    ₹{item.productId.price}
                  </Typography>

                  {/* QTY CONTROLS */}
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    mt={2}
                  >
                    <IconButton
                      size="small"
                      onClick={() =>
                        updateQty(
                          item.productId._id,
                          item.qty - 1
                        )
                      }
                    >
                      <RemoveIcon />
                    </IconButton>

                    <Typography fontWeight={600}>
                      {item.qty}
                    </Typography>

                    <IconButton
                      size="small"
                      onClick={() =>
                        updateQty(
                          item.productId._id,
                          item.qty + 1
                        )
                      }
                    >
                      <AddIcon />
                    </IconButton>

                    <Button
                      startIcon={<DeleteOutlineIcon />}
                      size="small"
                      color="error"
                      onClick={() =>
                        removeFromCart(item.productId._id)
                      }
                    >
                      Remove
                    </Button>
                  </Stack>
                </Box>

                {/* ITEM TOTAL */}
                <Typography fontWeight={700}>
                  ₹{item.productId.price * item.qty}
                </Typography>
              </Stack>
            </Paper>
          ))}
        </Box>

        {/* RIGHT – PRICE SUMMARY */}
        <Box flex={1}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              position: "sticky",
              top: 80,
            }}
          >
            <Typography fontWeight={700} mb={2}>
              PRICE DETAILS
            </Typography>

            <Stack spacing={1.2}>
              <PriceRow
                label="Total MRP"
                value={`₹${total}`}
              />
              <PriceRow
                label="Delivery Fee"
                value="FREE"
                highlight
              />
            </Stack>

            <Divider sx={{ my: 2 }} />

            <PriceRow
              label="Total Amount"
              value={`₹${total}`}
              bold
            />

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                py: 1.6,
                fontWeight: 700,
                backgroundColor: "#ff3f6c",
                "&:hover": {
                  backgroundColor: "#e73362",
                },
              }}
              onClick={() =>
                navigate("/checkout/address", {
                  state: { total },
                })
              }
            >
              PLACE ORDER
            </Button>
          </Paper>
        </Box>
      </Stack>
    </Box>
  );
}

/* ---------- PRICE ROW ---------- */

function PriceRow({ label, value, bold, highlight }) {
  return (
    <Stack direction="row" justifyContent="space-between">
      <Typography
        fontWeight={bold ? 700 : 500}
        color={highlight ? "success.main" : "inherit"}
      >
        {label}
      </Typography>
      <Typography
        fontWeight={bold ? 700 : 500}
        color={highlight ? "success.main" : "inherit"}
      >
        {value}
      </Typography>
    </Stack>
  );
}
