import {
  Box,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function CheckoutPayment() {
  const navigate = useNavigate();

  const handlePayNow = async () => {
    const address = JSON.parse(
      localStorage.getItem("checkoutAddress")
    );

    await axios.post("/orders", {
      address,
      paymentMethod: "CARD",
    });

    localStorage.removeItem("checkoutAddress");
    navigate("/orders");
  };

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" mb={2}>
          Payment
        </Typography>

        <Typography mb={2}>
          Card details are NOT stored (Demo Payment)
        </Typography>

        <Button
          fullWidth
          variant="contained"
          onClick={handlePayNow}
        >
          Pay Now
        </Button>
      </Paper>
    </Box>
  );
}
