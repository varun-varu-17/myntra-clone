import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Welcome to Myntra Clone
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Fashion for everyone
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/products")}
      >
        Shop Now
      </Button>
    </Box>
  );
}
