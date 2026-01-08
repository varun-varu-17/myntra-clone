import { Box, Paper, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SellerDashboard() {
  const navigate = useNavigate();

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>
        Seller Dashboard
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography mb={2}>
          Manage your products and orders
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/seller/products")}
        >
          Manage Products
        </Button>
        <Button
          variant="outlined"
          sx={{ ml: 2 }}
          onClick={() => navigate("/seller/orders")}
        >
          View Orders
        </Button>

      </Paper>
    </Box>
  );
}
