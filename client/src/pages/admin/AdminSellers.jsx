import {
  Table, TableBody, TableCell, TableHead,
  TableRow, Button, Box, Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function AdminSellers() {
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    axios.get("/admin/sellers").then(res => setSellers(res.data));
  }, []);

  const approve = async (id) => {
    await axios.put(`/admin/sellers/${id}/approve`);
    setSellers(sellers.map(s =>
      s._id === id ? { ...s, approved: true } : s
    ));
  };

  return (
    <Box p={3}>
      <Typography variant="h6">Seller Approvals</Typography>

      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Status</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>

        <TableBody>
          {sellers.map(s => (
            <TableRow key={s._id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.email}</TableCell>
              <TableCell>
                {s.approved ? "Approved" : "Pending"}
              </TableCell>
              <TableCell>
                {!s.approved && (
                  <Button onClick={() => approve(s._id)}>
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
