import { Box, Typography, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import ErrorAlert from "../../components/common/ErrorAlert";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/orders/my");
        console.log("MY ORDERS RESPONSE 👉", res.data);
        setOrders(res.data || []);
      } catch (err) {
        console.error("MY ORDERS ERROR 👉", err);
        setError("Failed to load orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>
        My Orders
      </Typography>

      <ErrorAlert message={error} />

      {orders.length === 0 && !error && (
        <Typography>No orders found</Typography>
      )}

      {orders.map((order) => (
        <Paper key={order._id} sx={{ p: 2, mb: 2 }}>
          <Typography>
            Order ID: {order._id}
          </Typography>

          <Typography>
            Total: ₹{order.totalAmount}
          </Typography>

          {order.items?.map((item) => (
            <Typography key={item._id}>
              {item.productId?.title} × {item.qty}
            </Typography>
          ))}
        </Paper>
      ))}
    </Box>
  );
}
