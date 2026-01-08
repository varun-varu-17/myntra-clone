import {
  Table, TableBody, TableCell, TableHead,
  TableRow, Button, Box, Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("/admin/products").then(res => setProducts(res.data));
  }, []);

  const approve = async (id) => {
    await axios.put(`/admin/products/${id}/approve`);
    setProducts(products.map(p =>
      p._id === id ? { ...p, isApproved: true } : p
    ));
  };

  return (
    <Box p={3}>
      <Typography variant="h6">Product Approvals</Typography>

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Seller</TableCell>
            <TableCell>Status</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map(p => (
            <TableRow key={p._id}>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.sellerId?.email}</TableCell>
              <TableCell>
                {p.isApproved ? "Approved" : "Pending"}
              </TableCell>
              <TableCell>
                {!p.isApproved && (
                  <Button onClick={() => approve(p._id)}>
                    Approve
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
