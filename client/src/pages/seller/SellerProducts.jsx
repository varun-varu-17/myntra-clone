import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
  Chip,
  Avatar,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const res = await axios.get("/seller/products");
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`/seller/products/${id}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Box p={4} bgcolor="#f5f6fa" >
      {/* HEADER */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            My Products
          </Typography>
          <Typography color="text.secondary" fontSize={14}>
            Manage your product listings
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            fontWeight: 700,
            px: 3,
            py: 1.2,
            borderRadius: 2,
            backgroundColor: "#ff3f6c",
            "&:hover": {
              backgroundColor: "#e73362",
            },
          }}
          onClick={() => navigate("/seller/products/new")}
        >
          Add Product
        </Button>
      </Box>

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
            <TableRow sx={{ backgroundColor: "#f0f2f5" }}>
              <TableCell sx={{ fontWeight: 700 }}>
                Image
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Product
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Price
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                Category
              </TableCell>
              <TableCell
                sx={{ fontWeight: 700 }}
                align="right"
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((p) => (
              <TableRow
                key={p._id}
                hover
                sx={{
                  "&:last-child td": { borderBottom: 0 },
                }}
              >
                {/* IMAGE */}
                <TableCell>
                  <Avatar
                    variant="rounded"
                    src={p.images?.[0] || ""}
                    alt={p.title}
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "#eee",
                    }}
                    imgProps={{
                      onError: (e) => {
                        e.target.src =
                          "https://via.placeholder.com/48?text=No+Img";
                      },
                    }}
                  />
                </TableCell>

                {/* TITLE */}
                <TableCell>
                  <Typography fontWeight={600}>
                    {p.title}
                  </Typography>
                </TableCell>

                {/* PRICE */}
                <TableCell>
                  <Typography fontWeight={700}>
                    ₹{p.price}
                  </Typography>
                </TableCell>

                {/* CATEGORY */}
                <TableCell>
                  <Chip
                    label={p.category}
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>

                {/* ACTIONS */}
                <TableCell align="right">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(`/seller/products/${p._id}`)
                    }
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => deleteProduct(p._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* EMPTY STATE */}
        {!products.length && (
          <Box p={4} textAlign="center">
            <Typography fontWeight={600}>
              No products yet 📦
            </Typography>
            <Typography
              color="text.secondary"
              fontSize={14}
              mt={1}
            >
              Start by adding your first product
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
