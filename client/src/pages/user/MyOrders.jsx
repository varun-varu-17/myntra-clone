import {
  Box,
  Typography,
  Paper,
  Divider,
  Stack,
  Chip,
} from "@mui/material";
import axios from "../../api/axios";
import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("/orders/my").then((res) => setOrders(res.data));
  }, []);

  /* ---------------- EMPTY STATE ---------------- */

  if (!orders.length) {
    return (
      <Box p={6} textAlign="center">
        <Typography variant="h6" fontWeight={700}>
          No Orders Yet
        </Typography>
        <Typography color="text.secondary" mt={1}>
          Looks like you haven’t placed any orders
        </Typography>
      </Box>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <Box maxWidth={900} mx="auto" p={3}>
      <Typography variant="h6" fontWeight={700} mb={3}>
        My Orders
      </Typography>

      {orders.map((order) => (
        <Paper
          key={order._id}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 2,
          }}
        >
          {/* HEADER */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={1}
          >
            <Typography fontWeight={700}>
              Order #{order._id.slice(-6)}
            </Typography>

            <Chip
              label={order.orderStatus}
              color={
                order.orderStatus === "DELIVERED"
                  ? "success"
                  : order.orderStatus === "SHIPPED"
                  ? "info"
                  : "warning"
              }
              size="small"
            />
          </Stack>

          <Typography
            fontSize={13}
            color="text.secondary"
            mb={2}
          >
            Placed on{" "}
            {new Date(order.createdAt).toDateString()}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {/* ITEMS */}
          <Stack spacing={1.2}>
            {order.items.map((item) => (
              <Stack
                key={item._id}
                direction="row"
                justifyContent="space-between"
              >
                <Typography fontWeight={500}>
                  {item.productId?.title}
                </Typography>

                <Typography color="text.secondary">
                  Qty {item.qty}
                </Typography>

                <Typography fontWeight={600}>
                  ₹{item.productId?.price * item.qty}
                </Typography>
              </Stack>
            ))}
          </Stack>

          <Divider sx={{ my: 2 }} />

          {/* FOOTER */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography fontWeight={700}>
              Total: ₹{order.totalAmount}
            </Typography>

            <Typography fontSize={14}>
              Payment:{" "}
              <b>{order.paymentMethod}</b>
            </Typography>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}
