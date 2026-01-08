import { Box, Button, Typography } from "@mui/material";
import axios from "../../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Snackbar } from "@mui/material";
import { useCart } from "../../context/CartContext";


export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { user } = useAuth();
    const navigate = useNavigate();
    const { loadCart } = useCart();


    useEffect(() => {
        axios.get(`/products/${id}`).then(res => setProduct(res.data));
    }, [id]);

    const [open, setOpen] = useState(false);

    const addToCart = async () => {
        if (!user) return navigate("/login");

        await axios.post("/cart", {
            productId: product._id,
        });

        await loadCart(); // 🔥 update navbar
        setOpen(true);    // snackbar
    };


    if (!product) return null;

    return (
        <Box p={4} maxWidth={1000} mx="auto">
            <Typography variant="h5" fontWeight={700}>
                {product.title}
            </Typography>

            <Typography
                fontSize={18}
                fontWeight={700}
                mt={1}
            >
                ₹{product.price}
            </Typography>

            <Button
                fullWidth
                variant="contained"
                sx={{
                    mt: 3,
                    py: 1.5,
                    fontWeight: 700,
                    backgroundColor: "#ff3f6c",
                    "&:hover": { backgroundColor: "#e73362" },
                }}
                onClick={addToCart}
            >
                ADD TO BAG
            </Button>
            <Snackbar
                open={open}
                autoHideDuration={2000}
                message="Added to bag"
                onClose={() => setOpen(false)}
            />

        </Box>
    );

}
