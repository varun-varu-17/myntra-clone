import {
  Box,
  Paper,
  Typography,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Divider,
  Tabs,
  Tab,
  TextField,
  Stack,
  Avatar,
} from "@mui/material";
import axios from "../../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CheckoutPayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const total = location.state?.total || 0;

  const [method, setMethod] = useState("ONLINE");
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(false);

  const { loadCart } = useCart();
  const address = JSON.parse(localStorage.getItem("checkoutAddress"));

  /* COD ORDER */
  const placeCODOrder = async () => {
    try {
      setLoading(true);
      await axios.post("/orders", {
        paymentMethod: "COD",
        address,
      });
      await loadCart();
      navigate("/orders");
    } catch {
      alert("Order failed");
    } finally {
      setLoading(false);
    }
  };

  /* ONLINE PAY */
  const handlePay = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const res = await axios.post("/orders", {
        paymentMethod: tab === 0 ? "UPI" : "CARD",
        address,
      });

      if (res.status === 200 || res.status === 201) {
        await loadCart();
        navigate("/orders");
      } else {
        alert("Payment failed");
      }
    } catch {
      alert("Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} mb={1}>
          Select Payment Method
        </Typography>

        {/* PAYMENT METHOD */}
        <RadioGroup
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <FormControlLabel
            value="ONLINE"
            control={<Radio />}
            label="Online Payment"
          />
          <FormControlLabel
            value="COD"
            control={<Radio />}
            label="Cash on Delivery"
          />
        </RadioGroup>

        {/* ---------------- ONLINE PAYMENT ---------------- */}
        {method === "ONLINE" && (
          <>
            <Divider sx={{ my: 3 }} />

            {/* HEADER */}
            <Box
              sx={{
                bgcolor: "#0f172a",
                color: "#fff",
                p: 2,
                borderRadius: 2,
              }}
            >
              <Typography fontWeight={700}>Razorpay</Typography>
              <Typography fontSize={13} sx={{ opacity: 0.8 }}>
                Myntra Clone
              </Typography>
            </Box>

            {/* AMOUNT */}
            <Box mt={2}>
              <Typography fontSize={13} color="text.secondary">
                Amount Payable
              </Typography>
              <Typography fontSize={22} fontWeight={700}>
                ₹{total}
              </Typography>
            </Box>

            {/* TABS */}
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              sx={{ mt: 2 }}
              variant="fullWidth"
            >
              <Tab label="UPI" />
              <Tab label="Cards" />
            </Tabs>

            {/* FORMS */}
            <Box mt={2}>
              {tab === 0 && (
                <Stack spacing={2}>
                  <TextField size="small" placeholder="example@upi" fullWidth />
                  <Stack direction="row" spacing={2} justifyContent="center">
                    <UpiApp name="PhonePe" color="#5f259f" />
                    <UpiApp name="GPay" color="#1a73e8" />
                    <UpiApp name="Paytm" color="#00baf2" />
                  </Stack>
                </Stack>
              )}

              {tab === 1 && (
                <Stack spacing={2}>
                  <TextField size="small" placeholder="Card Number" />
                  <Stack direction="row" spacing={1}>
                    <TextField size="small" placeholder="MM/YY" />
                    <TextField size="small" placeholder="CVV" />
                  </Stack>
                  <TextField size="small" placeholder="Name on Card" />
                </Stack>
              )}
            </Box>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 3 }}
              disabled={!total || loading}
              onClick={handlePay}
            >
              {loading ? "Processing..." : `Pay ₹${total}`}
            </Button>
          </>
        )}

        {/* ---------------- COD ---------------- */}
        {method === "COD" && (
          <>
            <Divider sx={{ my: 3 }} />

            <Button
              fullWidth
              variant="contained"
              disabled={loading}
              onClick={placeCODOrder}
            >
              {loading ? "Placing Order..." : "Place Order (COD)"}
            </Button>
          </>
        )}
      </Paper>
    </Box>
  );
}

/* UPI APP */
function UpiApp({ name, color }) {
  return (
    <Stack alignItems="center">
      <Avatar sx={{ bgcolor: color }}>{name[0]}</Avatar>
      <Typography fontSize={12}>{name}</Typography>
    </Stack>
  );
}
