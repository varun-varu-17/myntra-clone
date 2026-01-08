import {
  Box,
  Grid,
  Paper,
  Typography
} from "@mui/material";
import axios from "../../api/axios";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("/admin/analytics")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <Typography>Loading...</Typography>;

  return (
    <Box p={3}>
      <Typography variant="h5" mb={3}>
        Admin Dashboard
      </Typography>

      {/* STAT CARDS */}
      <Grid container spacing={2}>
        <StatCard title="Total Users" value={data.totalUsers} />
        <StatCard title="Total Sellers" value={data.totalSellers} />
        <StatCard title="Total Revenue" value={`₹${data.revenue}`} />
      </Grid>

      {/* SALES CHART */}
      <Paper sx={{ mt: 4, p: 2 }}>
        <Typography mb={2}>Sales Overview</Typography>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.salesByDate}>
            <XAxis dataKey="_id" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#1976d2"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Paper>
    </Box>
  );
}

function StatCard({ title, value }) {
  return (
    <Grid item xs={12} md={4}>
      <Paper sx={{ p: 2 }}>
        <Typography color="text.secondary">{title}</Typography>
        <Typography variant="h6">{value}</Typography>
      </Paper>
    </Grid>
  );
}
