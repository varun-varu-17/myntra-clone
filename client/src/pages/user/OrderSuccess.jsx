import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <Box p={4} textAlign="center">
      <Typography variant="h5" mb={2}>
        🎉 Order Placed Successfully!
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Thank you for shopping with us
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/products")}
      >
        CONTINUE SHOPPING
      </Button>
    </Box>
  );
}
