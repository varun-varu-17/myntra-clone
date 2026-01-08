import {
  Box,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("/orders/my").then(res => setOrders(res.data));
  }, []);

  if (orders.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h6">No orders yet</Typography>
        <Typography color="text.secondary">
          You haven’t placed any orders
        </Typography>
      </Box>
    );
  }

  return (
    <Box p={3} maxWidth={900} mx="auto">
      <Typography variant="h6" mb={2}>
        My Orders
      </Typography>

      {orders.map(order => (
        <Paper key={order._id} sx={{ p: 2, mb: 2 }}>
          <Typography fontWeight={600}>
            Order ID: {order._id.slice(-6)}
          </Typography>

          <Typography color="text.secondary">
            Date: {new Date(order.createdAt).toDateString()}
          </Typography>

          <Divider sx={{ my: 1 }} />

          <Typography>
            Items: {order.products.length}
          </Typography>
          <Typography fontWeight={700}>
            Total: ₹{order.totalAmount}
          </Typography>

          <Typography color="primary">
            Status: {order.orderStatus}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
