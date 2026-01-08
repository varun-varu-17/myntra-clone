import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditProduct() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    brand: "",
    image: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      axios.get(`/seller/products/${id}`).then((res) => {
        setForm(res.data);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await axios.put(`/seller/products/${id}`, form);
    } else {
      await axios.post("/seller/products", form);
    }

    navigate("/seller/products");
  };

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          {id ? "Edit Product" : "Add Product"}
        </Typography>

        <TextField
          fullWidth
          label="Title"
          margin="normal"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Price"
          margin="normal"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Category"
          margin="normal"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Brand"
          margin="normal"
          value={form.brand}
          onChange={(e) =>
            setForm({ ...form, brand: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Image URL"
          margin="normal"
          value={form.image}
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          {id ? "Update Product" : "Create Product"}
        </Button>
      </Paper>
    </Box>
  );
}
