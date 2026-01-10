import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Select,
  MenuItem,
  Chip,
  TableContainer,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

const statuses = ["PLACED", "SHIPPED", "DELIVERED"];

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

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.get("/admin/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/admin/orders/${id}`, { status });
      fetchOrders();
    } catch {
      alert("Not authorized or server error");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <Box p={4} bgcolor="#f5f6fa" minHeight="100vh">
      <Typography variant="h4" fontWeight={800} mb={3}>
        Order Management
      </Typography>

      <Paper elevation={4} sx={{ borderRadius: 3 }}>
        {/* 🔥 SCROLL CONTAINER */}
        <TableContainer sx={{ maxHeight: "70vh" }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f0f2f5" }}>
                <TableCell sx={{ fontWeight: 700 }}>
                  Order ID
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Customer
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Amount
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>
                  Status
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id} hover>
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
                    <Typography fontWeight={700}>
                      ₹{order.totalAmount}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Chip
                        label={order.orderStatus}
                        size="small"
                        color={statusColor(order.orderStatus)}
                        sx={{ fontWeight: 700 }}
                      />

                      <Select
                        size="small"
                        value={order.orderStatus}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                      >
                        {statuses.map((s) => (
                          <MenuItem key={s} value={s}>
                            {s}
                          </MenuItem>
                        ))}
                      </Select>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}

              {!orders.length && (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Box p={4} textAlign="center">
                      <Typography color="text.secondary">
                        No orders found
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
