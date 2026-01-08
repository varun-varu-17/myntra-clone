import {
  Box,
  Typography,
  Button,
  Divider,
} from "@mui/material";
import { useCart } from "../../context/CartContext";
import axios from "../../api/axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MiniCart() {
  const [cart, setCart] = useState(null);
  const { loadCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/cart").then((res) => setCart(res.data));
  }, []);

  if (!cart || cart.items.length === 0) {
    return (
      <Box p={2}>
        <Typography>Your bag is empty</Typography>
      </Box>
    );
  }

  const total = cart.items.reduce(
    (s, i) => s + i.productId.price * i.qty,
    0
  );

  return (
    <Box p={2} width={300}>
      {cart.items.map((i) => (
        <Box key={i._id} mb={1}>
          <Typography fontSize={13}>
            {i.productId.title}
          </Typography>
          <Typography fontSize={12}>
            ₹{i.productId.price} × {i.qty}
          </Typography>
        </Box>
      ))}

      <Divider sx={{ my: 1 }} />

      <Typography fontWeight={700}>
        Total: ₹{total}
      </Typography>

      <Button
        fullWidth
        sx={{ mt: 1 }}
        variant="contained"
        onClick={() => navigate("/cart")}
      >
        VIEW BAG
      </Button>
    </Box>
  );
}
