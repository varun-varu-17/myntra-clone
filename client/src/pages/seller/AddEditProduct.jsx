import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Divider,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    brand: "",
    image: "",
  });

  /* ---------------- LOAD PRODUCT (EDIT) ---------------- */

  useEffect(() => {
    if (id) {
      axios.get(`/seller/products/${id}`).then((res) => {
        setForm({
          title: res.data.title || "",
          price: res.data.price || "",
          category: res.data.category || "",
          brand: res.data.brand || "",
          image: res.data.image || "",
        });
      });
    }
  }, [id]);

  /* ---------------- VALIDATION ---------------- */

  const validate = () => {
    const err = {};

    if (!form.title.trim()) err.title = "Title is required";
    if (!form.price || Number(form.price) <= 0)
      err.price = "Enter valid price";
    if (!form.category.trim()) err.category = "Category is required";
    if (!form.brand.trim()) err.brand = "Brand is required";
    if (!form.image.trim()) err.image = "Image URL is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      if (id) {
        await axios.put(`/seller/products/${id}`, form);
      } else {
        await axios.post("/seller/products", form);
      }

      navigate("/seller/products");
    } catch (err) {
      alert("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <Box
      bgcolor="#f5f6fa"
      display="flex"
      alignItems="center"
      justifyContent="center"
      p={3}
    >
      <Paper
        elevation={5}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 520,
          borderRadius: 3,
        }}
      >
        {/* HEADER */}
        <Typography
          variant="h5"
          fontWeight={800}
          mb={0.5}
        >
          {id ? "Edit Product" : "Add New Product"}
        </Typography>

        <Typography
          color="text.secondary"
          fontSize={14}
          mb={2}
        >
          Fill product details carefully before saving
        </Typography>

        <Divider sx={{ mb: 3 }} />

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Product Title"
            margin="normal"
            value={form.title}
            error={!!errors.title}
            helperText={errors.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Price (₹)"
            type="number"
            margin="normal"
            value={form.price}
            error={!!errors.price}
            helperText={errors.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Category"
            margin="normal"
            value={form.category}
            error={!!errors.category}
            helperText={errors.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Brand"
            margin="normal"
            value={form.brand}
            error={!!errors.brand}
            helperText={errors.brand}
            onChange={(e) =>
              setForm({ ...form, brand: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Image URL"
            margin="normal"
            value={form.image}
            error={!!errors.image}
            helperText={errors.image}
            onChange={(e) =>
              setForm({ ...form, image: e.target.value })
            }
          />

          {/* IMAGE PREVIEW */}
          {form.image && (
            <Box
              mt={2}
              display="flex"
              justifyContent="center"
            >
              <img
                src={form.image}
                alt="preview"
                style={{
                  height: 120,
                  objectFit: "contain",
                  borderRadius: 8,
                }}
              />
            </Box>
          )}

          {/* ACTION BUTTON */}
          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.4,
              fontWeight: 700,
              fontSize: 15,
              backgroundColor: "#ff3f6c",
              "&:hover": {
                backgroundColor: "#e73362",
              },
            }}
          >
            {loading
              ? "Saving..."
              : id
              ? "Update Product"
              : "Create Product"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
