import {
  Grid,
  Box,
  Typography,
  Container,
  Skeleton,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../../components/user/ProductCard";
import { useSearchParams } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [params] = useSearchParams();

  useEffect(() => {
    const q = params.get("search");

    const url = q
      ? `/products/search?q=${q}`
      : "/products/approved";

    setLoading(true);

    axios.get(url).then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  }, [params]);

  return (
    <Box sx={{ backgroundColor: "#fafafa", minHeight: "100vh" }}>
      <Container maxWidth="xl">
        {/* PAGE HEADER */}
        <Box py={3}>
          <Typography variant="h5" fontWeight={700}>
            {params.get("search")
              ? `Search results for "${params.get("search")}"`
              : "All Products"}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            mt={0.5}
          >
            {products.length} items found
          </Typography>
        </Box>

        {/* PRODUCTS GRID */}
        <Grid container spacing={3}>
          {/* LOADING SKELETON */}
          {loading &&
            Array.from(new Array(8)).map((_, i) => (
              <Grid item xs={6} sm={4} md={3} key={i}>
                <Skeleton
                  variant="rectangular"
                  height={320}
                  sx={{ borderRadius: 2 }}
                />
                <Skeleton width="80%" sx={{ mt: 1 }} />
                <Skeleton width="40%" />
              </Grid>
            ))}

          {/* EMPTY STATE */}
          {!loading && products.length === 0 && (
            <Grid item xs={12}>
              <Box
                textAlign="center"
                py={8}
                color="text.secondary"
              >
                <Typography variant="h6">
                  No products found 😕
                </Typography>
                <Typography mt={1}>
                  Try searching with different keywords
                </Typography>
              </Box>
            </Grid>
          )}

          {/* PRODUCT LIST */}
          {!loading &&
            products.map((p) => (
              <Grid item xs={6} sm={4} md={3} key={p._id}>
                <ProductCard product={p} />
              </Grid>
            ))}
        </Grid>
      </Container>
    </Box>
  );
}
