import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Paper,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  /* ---------------- VALIDATION ---------------- */

  const validate = () => {
    const err = {};

    if (!form.name.trim()) err.name = "Name is required";

    if (!form.email.trim())
      err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      err.email = "Enter a valid email";

    if (!form.password)
      err.password = "Password is required";
    else if (form.password.length < 6)
      err.password = "Minimum 6 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ---------------- REGISTER ---------------- */

  const handleRegister = async () => {
    if (!validate()) return;

    try {
      setLoading(true);
      await axios.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setErrors({
        general:
          err.response?.data?.message ||
          "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <Box
      minHeight="80vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgcolor="#f5f5f6"
    >
      <Paper
        elevation={6}
        sx={{
          width: 400,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          fontWeight={800}
          textAlign="center"
          mb={1}
        >
          Create Account ✨
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={3}
          fontSize={14}
        >
          Join Myntra Clone in seconds
        </Typography>

        {/* GENERAL ERROR */}
        {errors.general && (
          <Typography
            color="error"
            fontSize={13}
            mb={2}
            textAlign="center"
          >
            {errors.general}
          </Typography>
        )}

        <TextField
          fullWidth
          label="Full Name"
          name="name"
          value={form.name}
          error={!!errors.name}
          helperText={errors.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          sx={{ mt: 2 }}
          value={form.email}
          error={!!errors.email}
          helperText={errors.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <TextField
          fullWidth
          label="Password"
          name="password"
          type="password"
          sx={{ mt: 2 }}
          value={form.password}
          error={!!errors.password}
          helperText={errors.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />
{/* 
        <TextField
          fullWidth
          select
          name="role"
          label="Register as"
          sx={{ mt: 2 }}
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <MenuItem value="USER">User</MenuItem>
          <MenuItem value="SELLER">Seller</MenuItem>
        </TextField> */}

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            py: 1.3,
            fontWeight: 700,
            bgcolor: "#ff3f6c",
            "&:hover": {
              bgcolor: "#e73362",
            },
          }}
          disabled={loading}
          onClick={handleRegister}
        >
          {loading ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Create Account"
          )}
        </Button>

        <Button
          fullWidth
          variant="text"
          sx={{ mt: 2, fontWeight: 600 }}
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </Button>
      </Paper>
    </Box>
  );
}
