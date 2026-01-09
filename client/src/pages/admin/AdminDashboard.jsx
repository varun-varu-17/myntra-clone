import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import axios from "../../api/axios";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("/admin/analytics")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) {
    return (
      <Box p={4}>
        <Typography>Loading dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box p={4} bgcolor="#f5f6fa" >
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight={800}
        mb={4}
      >
        Admin Dashboard
      </Typography>

      {/* STAT CARDS */}
      <Grid container spacing={3}>
        <StatCard
          title="Total Users"
          value={data.totalUsers}
          gradient="linear-gradient(135deg, #667eea, #764ba2)"
        />
        <StatCard
          title="Total Sellers"
          value={data.totalSellers}
          gradient="linear-gradient(135deg, #43cea2, #185a9d)"
        />
        <StatCard
          title="Total Revenue"
          value={`₹${data.revenue}`}
          gradient="linear-gradient(135deg, #ff758c, #ff7eb3)"
        />
      </Grid>

      {/* SALES CHART */}
      <Paper
        elevation={4}
        sx={{
          mt: 5,
          p: 3,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          mb={2}
        >
          Sales Overview
        </Typography>

        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data.salesByDate}>
            <XAxis dataKey="_id" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Paper>
    </Box>
  );
}

/* ---------------- STAT CARD ---------------- */

function StatCard({ title, value, gradient }) {
  return (
    <Grid item xs={12} md={4}>
      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
          color: "#fff",
          background: gradient,
        }}
      >
        <Typography
          fontSize={14}
          sx={{ opacity: 0.85 }}
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          fontWeight={800}
          mt={1}
        >
          {value}
        </Typography>
      </Paper>
    </Grid>
  );
}
