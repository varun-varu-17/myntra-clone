import {
  Box, Paper, Typography, Button, RadioGroup,
  FormControlLabel, Radio
} from "@mui/material";
import axios from "../../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";


export default function CheckoutPayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const total = location.state?.total;
  const [method, setMethod] = useState("ONLINE");
  const { loadCart } = useCart();

  const address = JSON.parse(localStorage.getItem("checkoutAddress"));

  const handleContinue = async () => {
    if (method === "COD") {
      await axios.post("/orders", {
        paymentMethod: "COD",
        address,
      });
      await loadCart();         
      navigate("/orders");
    } else {
      navigate("/checkout/razorpay", { state: { total } });
    }
  };

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Select Payment</Typography>

        <RadioGroup value={method} onChange={e => setMethod(e.target.value)}>
          <FormControlLabel value="ONLINE" control={<Radio />} label="Online Payment" />
          <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
        </RadioGroup>

        <Button fullWidth variant="contained" onClick={handleContinue}>
          Continue
        </Button>
      </Paper>
    </Box>
  );
}
