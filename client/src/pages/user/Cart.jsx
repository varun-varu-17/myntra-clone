import {
  Box,
  Typography,
  Paper,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";


export default function Cart() {
  const [cart, setCart] = useState(null);
  const { loadCart } = useCart();
  const navigate = useNavigate();

  // Load cart from DB
  const fetchCart = async () => {
    const res = await axios.get("/cart");
    setCart(res.data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update quantity
  const updateQty = async (productId, qty) => {
    if (qty < 1) return;

    await axios.put("/cart/qty", {
      productId,
      qty,
    });

    await fetchCart();
    await loadCart(); // 🔥 update navbar count
  };

  // ❌ REMOVE ITEM FROM CART
  const removeFromCart = async (productId) => {
    await axios.delete(`/cart/${productId}`);
    await fetchCart();
    await loadCart(); // 🔥 update navbar count
  };

  // Empty cart UI
  if (!cart || cart.items.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h6">Your bag is empty</Typography>
        <Typography color="text.secondary">
          Add items to start shopping
        </Typography>
      </Box>
    );
  }

  const total = cart.items.reduce(
    (sum, i) => sum + i.productId.price * i.qty,
    0
  );

  return (
    <Box p={3} maxWidth={900} mx="auto">
      <Typography variant="h6" mb={2}>
        My Bag ({cart.items.length} items)
      </Typography>

      {/* CART ITEMS */}
      {cart.items.map((item) => (
        <Paper key={item._id} sx={{ p: 2, mb: 2 }}>
          <Typography fontWeight={600}>
            {item.productId.title}
          </Typography>

          <Typography color="text.secondary">
            ₹{item.productId.price}
          </Typography>

          {/* QTY + REMOVE */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            mt={1}
          >
            <Button
              variant="outlined"
              size="small"
              onClick={() =>
                updateQty(item.productId._id, item.qty - 1)
              }
            >
              –
            </Button>

            <Typography>{item.qty}</Typography>

            <Button
              variant="outlined"
              size="small"
              onClick={() =>
                updateQty(item.productId._id, item.qty + 1)
              }
            >
              +
            </Button>

            {/* ❌ REMOVE BUTTON */}
            <Button
              size="small"
              color="error"
              onClick={() =>
                removeFromCart(item.productId._id)
              }
            >
              Remove
            </Button>
          </Stack>
        </Paper>
      ))}

      <Divider sx={{ my: 2 }} />

      {/* TOTAL */}
      <Typography variant="h6" fontWeight={700}>
        Total: ₹{total}
      </Typography>

      {/* PLACE ORDER */}
      <Button
        fullWidth
        variant="contained"
        sx={{
          mt: 2,
          py: 1.5,
          fontWeight: 700,
          backgroundColor: "#ff3f6c",
        }}
        onClick={() => navigate("/checkout/address")}
      >
        PLACE ORDER
      </Button>
    </Box>
  );
}
