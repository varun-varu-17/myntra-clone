import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Box,
  Typography,
  Avatar,
  Chip,
  Paper,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/admin/products").then((res) => setProducts(res.data));
  }, []);

  const approve = async (id) => {
    await axios.put(`/admin/products/${id}/approve`);
    setProducts((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, isApproved: true } : p
      )
    );
  };

  return (
    <Box p={4} bgcolor="#f9fafb" >
      <Typography variant="h5" fontWeight={700} mb={3}>
        Product Approvals
      </Typography>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "#f1f5f9" }}>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Seller</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p) => {
              const image =
                p.images && p.images.length > 0
                  ? p.images[0]
                  : null;

              return (
                <TableRow
                  key={p._id}
                  hover
                  sx={{
                    "&:last-child td": { borderBottom: 0 },
                  }}
                >
                  {/* PRODUCT */}
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar
                        variant="rounded"
                        src={image || undefined}
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: "#e5e7eb",
                        }}
                      >
                        {!image && p.title[0]}
                      </Avatar>

                      <Box>
                        <Typography fontWeight={600}>
                          {p.title}
                        </Typography>
                        <Typography
                          fontSize={12}
                          color="text.secondary"
                        >
                          ₹{p.price} • {p.category}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* SELLER */}
                  <TableCell>
                    <Typography fontSize={14}>
                      {p.sellerId?.email}
                    </Typography>
                  </TableCell>

                  {/* STATUS */}
                  <TableCell>
                    <Chip
                      label={
                        p.isApproved ? "Approved" : "Pending"
                      }
                      color={
                        p.isApproved ? "success" : "warning"
                      }
                      size="small"
                    />
                  </TableCell>

                  {/* ACTION */}
                  <TableCell align="right">
                    <Button
                      variant="contained"
                      size="small"
                      disabled={p.isApproved}
                      onClick={() => approve(p._id)}
                      sx={{
                        minWidth: 90,
                      }}
                    >
                      {p.isApproved ? "Approved" : "Approve"}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}

            {products.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                  sx={{ py: 4 }}
                >
                  <Typography color="text.secondary">
                    No products found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
