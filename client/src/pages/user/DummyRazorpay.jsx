import {
    Box,
    Paper,
    Typography,
    Button,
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

export default function DummyRazorpay() {
    const navigate = useNavigate();
    const location = useLocation();
    const total = location.state?.total || 0;
    const [tab, setTab] = useState(0);
    const [loading, setLoading] = useState(false);

    const { loadCart } = useCart();
    const address = JSON.parse(localStorage.getItem("checkoutAddress"));

    const handlePay = async () => {
        if (loading) return;

        try {
            setLoading(true);

            const res = await axios.post("/orders", {
                paymentMethod: tab === 0 ? "UPI" : "CARD",
                address,
            });
            console.log(res);
            
            // ✅ ONLY after successful order creation
            if (res.status === 201 || res.status === 200) {
                await loadCart();          // 🔥 refresh navbar count
                navigate("/orders");
            } else {
                alert("Order failed. Please try again.");
            }
        } catch (err) {
            console.error(err);
            alert("Payment failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <Box bgcolor="#f3f4f6" display="flex" justifyContent="center" p={2}>
            <Paper sx={{ width: 380, borderRadius: 4, overflow: "hidden" }}>
                <Box sx={{ bgcolor: "#0f172a", color: "#fff", p: 2.5 }}>
                    <Typography fontWeight={700}>Razorpay</Typography>
                    <Typography fontSize={13} sx={{ opacity: 0.8 }}>
                        Myntra Clone
                    </Typography>
                </Box>

                <Box p={2.5}>
                    <Typography color="text.secondary" fontSize={13}>
                        Amount Payable
                    </Typography>
                    <Typography fontSize={24} fontWeight={700}>
                        ₹{total}
                    </Typography>
                </Box>

                <Divider />

                <Tabs value={tab} onChange={(_, v) => setTab(v)} fullWidth>
                    <Tab label="UPI" />
                    <Tab label="Cards" />
                </Tabs>

                <Box p={2.5}>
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

                <Divider />

                <Box p={2.5}>
                    <Button
                        fullWidth
                        variant="contained"
                        disabled={!total || loading}
                        onClick={handlePay}
                    >
                        {loading ? "Processing..." : `Pay ₹${total}`}
                    </Button>

                    <Button fullWidth variant="text" onClick={() => navigate(-1)}>
                        Cancel
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}

function UpiApp({ name, color }) {
    return (
        <Stack alignItems="center">
            <Avatar sx={{ bgcolor: color }}>{name[0]}</Avatar>
            <Typography fontSize={12}>{name}</Typography>
        </Stack>
    );
}
