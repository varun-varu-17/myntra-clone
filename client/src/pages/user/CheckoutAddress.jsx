import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutAddress() {
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    addressLine: "",
    city: "",
    pincode: "",
  });

  const navigate = useNavigate();

  const handleNext = () => {
    localStorage.setItem(
      "checkoutAddress",
      JSON.stringify(address)
    );
    navigate("/checkout/payment");
  };

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          Delivery Address
        </Typography>

        {Object.keys(address).map((key) => (
          <TextField
            key={key}
            fullWidth
            margin="normal"
            label={key}
            value={address[key]}
            onChange={(e) =>
              setAddress({ ...address, [key]: e.target.value })
            }
          />
        ))}

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleNext}
        >
          Continue to Payment
        </Button>
      </Paper>
    </Box>
  );
}
