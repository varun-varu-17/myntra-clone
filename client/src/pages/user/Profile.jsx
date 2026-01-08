import { Box, Typography, Paper, Button } from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box p={3} maxWidth={500} mx="auto">
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">My Profile</Typography>

        <Typography mt={2}>
          <b>Name:</b> {user.name}
        </Typography>

        <Typography>
          <b>Email:</b> {user.email}
        </Typography>

        <Typography>
          <b>Role:</b> {user.role}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          color="error"
          sx={{ mt: 3 }}
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </Button>
      </Paper>
    </Box>
  );
}
