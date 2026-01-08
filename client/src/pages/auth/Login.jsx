import { Box, Button, TextField, Typography } from "@mui/material";
import axios from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await axios.post("/auth/login", { email, password });
    login(res.data);

    if (res.data.user.role === "ADMIN") navigate("/admin/dashboard");
    else if (res.data.user.role === "SELLER") navigate("/seller/dashboard");
    else navigate("/");
  };

  return (
    <Box sx={{ maxWidth: 350, mx: "auto", mt: 8 }}>
      <Typography variant="h6" mb={2}>Login</Typography>
      <TextField fullWidth label="Email" onChange={e => setEmail(e.target.value)} />
      <TextField
        fullWidth
        label="Password"
        type="password"
        sx={{ mt: 2 }}
        onChange={e => setPassword(e.target.value)}
      />
      <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleLogin}>
        Login
      </Button>
      <Button
        fullWidth
        sx={{ mt: 2 }}
        onClick={() => navigate("/register")}
      >
        Create new account
      </Button>

    </Box>
  );
}
