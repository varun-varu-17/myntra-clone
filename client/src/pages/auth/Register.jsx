import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    await axios.post("/auth/register", form);
    navigate("/login");
  };

  return (
    <Box sx={{ maxWidth: 360, mx: "auto", mt: 8 }}>
      <Typography variant="h6" mb={2}>
        Create Account
      </Typography>

      <TextField
        fullWidth
        label="Name"
        name="name"
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Email"
        name="email"
        sx={{ mt: 2 }}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        label="Password"
        name="password"
        type="password"
        sx={{ mt: 2 }}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        select
        name="role"
        label="Register as"
        sx={{ mt: 2 }}
        value={form.role}
        onChange={handleChange}
      >
        <MenuItem value="USER">User</MenuItem>
        <MenuItem value="SELLER">Seller</MenuItem>
      </TextField>

      <Button
        fullWidth
        variant="contained"
        sx={{
          mt: 3,
          py: 1.2,
          fontWeight: 700,
          backgroundColor: "#ff3f6c",
          "&:hover": { backgroundColor: "#e73362" },
        }}
        onClick={handleRegister}
      >
        SIGN UP
      </Button>
    </Box>
  );
}
