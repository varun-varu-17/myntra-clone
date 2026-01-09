import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

/* ---------------- STATUS COLOR ---------------- */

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

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("/seller/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Box p={4} bgcolor="#f5f6fa" minHeight="100vh">
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight={800}
        mb={1}
      >
        Orders for Your Products
      </Typography>

      <Typography
        color="text.secondary"
        mb={3}
      >
        Track and manage orders containing your products
      </Typography>

      {/* TABLE */}
      <Paper
        elevation={4}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{ backgroundColor: "#f0f2f5" }}
            >
              <TableCell sx={{ fontWeight: 700 }}>
                Order ID
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Customer
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Product
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Qty
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order) =>
              order.items.map((item) => (
                <TableRow
                  key={item._id}
                  hover
                >
                  <TableCell>
                    <Typography fontWeight={600}>
                      #{order._id.slice(-6)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontSize={14}>
                      {order.userId?.email}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {item.productId?.title}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography fontWeight={600}>
                      {item.qty}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={order.orderStatus}
                      size="small"
                      color={statusColor(order.orderStatus)}
                      sx={{ fontWeight: 700 }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* EMPTY STATE */}
        {!orders.length && (
          <Box p={4} textAlign="center">
            <Typography fontWeight={600}>
              No orders yet 📦
            </Typography>
            <Typography
              color="text.secondary"
              fontSize={14}
              mt={1}
            >
              Orders for your products will appear here
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
