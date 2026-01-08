import { Grid, Box } from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";
import ProductCard from "../../components/user/ProductCard";
import { useSearchParams } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/products").then((res) => {
      console.log("PRODUCTS:", res.data); 
      setProducts(res.data);
    });
  }, []);

  const [params] = useSearchParams();

  useEffect(() => {
    const q = params.get("search");

    const url = q
      ? `/products/search?q=${q}`
      : "/products";

    axios.get(url).then((res) => {
      setProducts(res.data);
    });
    
  }, [params]);

  return (
    <Box p={3}>
      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={6} md={3} key={p._id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
