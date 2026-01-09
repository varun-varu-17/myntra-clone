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

const statusColor = (status) => {
  switch (status) {
    case "DELIVERED":
      return "success";
    case "SHIPPED":
      return "info";
    default:
      return "warning";
  }
};

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("/orders/my").then((res) => setOrders(res.data));
  }, []);

  /* ---------------- EMPTY STATE ---------------- */

  if (!orders.length) {
    return (
      <Box
        height="70vh"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
      >
        <Typography variant="h6" fontWeight={700}>
          No Orders Yet 🛍️
        </Typography>
        <Typography color="text.secondary" mt={1}>
          Your orders will appear here once you shop
        </Typography>
      </Box>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <Box maxWidth={900} mx="auto" p={3}>
      <Typography
        variant="h5"
        fontWeight={800}
        mb={3}
      >
        My Orders
      </Typography>

      {orders.map((order) => (
        <Paper
          key={order._id}
          elevation={3}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            background:
              "linear-gradient(180deg, #ffffff, #fafafa)",
          }}
        >
          {/* HEADER */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography fontWeight={700}>
                Order #{order._id.slice(-6)}
              </Typography>
              <Typography
                fontSize={13}
                color="text.secondary"
              >
                Placed on{" "}
                {new Date(order.createdAt).toDateString()}
              </Typography>
            </Box>

            <Chip
              label={order.orderStatus}
              color={statusColor(order.orderStatus)}
              sx={{
                fontWeight: 700,
                px: 1,
              }}
            />
          </Stack>

          <Divider sx={{ my: 2 }} />

          {/* ITEMS */}
          <Stack spacing={1.2}>
            {order.items.map((item) => (
              <Stack
                key={item._id}
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography fontWeight={600}>
                    {item.productId?.title}
                  </Typography>
                  <Typography
                    fontSize={13}
                    color="text.secondary"
                  >
                    Qty: {item.qty}
                  </Typography>
                </Box>

                <Typography fontWeight={700}>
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
            <Typography fontWeight={800} fontSize={16}>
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
