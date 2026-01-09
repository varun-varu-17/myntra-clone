import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import axios from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  /* ---------------- VALIDATION ---------------- */

  const validate = () => {
    const err = {};

    if (!email.trim()) err.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email))
      err.email = "Enter a valid email";

    if (!password) err.password = "Password is required";
    else if (password.length < 6)
      err.password = "Minimum 6 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ---------------- LOGIN ---------------- */

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await axios.post("/auth/login", {
        email,
        password,
      });

      login(res.data);

      const role = res.data.user.role;

      if (role === "ADMIN") navigate("/admin/dashboard");
      else if (role === "SELLER") navigate("/seller/dashboard");
      else navigate("/");
    } catch (err) {
      setErrors({
        general:
          err.response?.data?.message ||
          "Invalid email or password",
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
          width: 380,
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
          Welcome Back 👋
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={3}
          fontSize={14}
        >
          Login to continue shopping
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
          label="Email"
          value={email}
          error={!!errors.email}
          helperText={errors.email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          sx={{ mt: 2 }}
          value={password}
          error={!!errors.password}
          helperText={errors.password}
          onChange={(e) => setPassword(e.target.value)}
        />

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
          onClick={handleLogin}
        >
          {loading ? (
            <CircularProgress size={22} color="inherit" />
          ) : (
            "Login"
          )}
        </Button>

        <Button
          fullWidth
          variant="text"
          sx={{ mt: 2, fontWeight: 600 }}
          onClick={() => navigate("/register")}
        >
          Create new account
        </Button>
      </Paper>
    </Box>
  );
}
