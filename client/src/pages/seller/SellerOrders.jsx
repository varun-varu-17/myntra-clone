import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("/seller/orders").then((res) => {
      setOrders(res.data);
    });
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>
        Orders for Your Products
      </Typography>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order) =>
              order.items.map((item) => (
                <TableRow key={item._id}>
                  <TableCell>{order._id}</TableCell>
                  <TableCell>
                    {order.userId?.email}
                  </TableCell>
                  <TableCell>
                    {item.productId?.title}
                  </TableCell>
                  <TableCell>{item.qty}</TableCell>
                  <TableCell>{order.orderStatus}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
