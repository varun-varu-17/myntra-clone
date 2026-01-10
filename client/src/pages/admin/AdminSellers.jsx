import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Box,
  Typography,
  Chip,
  Paper,
  Avatar,
  RadioGroup,
  FormControlLabel,
  Radio,
  Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("USER"); // USER | SELLER

  useEffect(() => {
    axios.get("/admin/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  const makeSeller = async (id) => {
    await axios.put(`/admin/users/${id}/approve`);

    setUsers((prev) =>
      prev.map((u) =>
        u._id === id
          ? { ...u, role: "SELLER", approved: true }
          : u
      )
    );
  };

  const filteredUsers = users.filter(
    (u) => u.role === filter
  );

  return (
    <Box p={4} bgcolor="#f9fafb" >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h5" fontWeight={700}>
          User Management
        </Typography>

        {/* RADIO FILTER */}
        <RadioGroup
          row
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <FormControlLabel
            value="USER"
            control={<Radio />}
            label="Users"
          />
          <FormControlLabel
            value="SELLER"
            control={<Radio />}
            label="Sellers"
          />
        </RadioGroup>
      </Stack>

      <Paper elevation={0} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: "#f1f5f9" }}>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.map((u) => (
              <TableRow key={u._id} hover>
                {/* USER */}
                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar>{u.name?.[0]}</Avatar>
                    <Typography fontWeight={600}>
                      {u.name}
                    </Typography>
                  </Box>
                </TableCell>

                {/* EMAIL */}
                <TableCell>{u.email}</TableCell>

                {/* STATUS */}
                <TableCell>
                  <Chip
                    label={u.approved ? "Approved" : "Pending"}
                    color={u.approved ? "success" : "warning"}
                    size="small"
                  />
                </TableCell>

                {/* ACTION */}
                <TableCell align="right">
                  {filter === "USER" && (
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => makeSeller(u._id)}
                    >
                      Make Seller
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}

            {filteredUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No {filter.toLowerCase()}s found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
