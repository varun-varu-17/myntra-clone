import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SellerDashboard() {
  const navigate = useNavigate();

  return (
    <Box
      minHeight="100vh"
      bgcolor="#f5f6fa"
      p={4}
    >
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight={800}
        mb={3}
      >
        Seller Dashboard
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Manage your products, track orders, and grow your business
      </Typography>

      {/* ACTION CARDS */}
      <Grid container spacing={3}>
        {/* PRODUCTS */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              height: "100%",
              background:
                "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              mb={1}
            >
              Manage Products
            </Typography>

            <Typography
              fontSize={14}
              sx={{ opacity: 0.9 }}
              mb={3}
            >
              Add, edit, or remove your product listings
            </Typography>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#fff",
                color: "#5a67d8",
                fontWeight: 700,
                "&:hover": {
                  bgcolor: "#f0f0f0",
                },
              }}
              onClick={() => navigate("/seller/products")}
            >
              Go to Products
            </Button>
          </Paper>
        </Grid>

        {/* ORDERS */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 3,
              height: "100%",
              background:
                "linear-gradient(135deg, #43cea2, #185a9d)",
              color: "#fff",
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              mb={1}
            >
              View Orders
            </Typography>

            <Typography
              fontSize={14}
              sx={{ opacity: 0.9 }}
              mb={3}
            >
              Track customer orders and fulfillment status
            </Typography>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#fff",
                color: "#0f766e",
                fontWeight: 700,
                "&:hover": {
                  bgcolor: "#f0f0f0",
                },
              }}
              onClick={() => navigate("/seller/orders")}
            >
              View Orders
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
