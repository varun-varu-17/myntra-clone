import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#ff3f6c", // Myntra pink
    },
    text: {
      primary: "#282c3f",
      secondary: "#535766",
    },
    background: {
      default: "#ffffff",
    },
  },
  typography: {
    fontFamily: `"Assistant", "Helvetica", "Arial", sans-serif`,
    h6: {
      fontWeight: 700,
    },
    body1: {
      fontSize: "14px",
    },
  },
});

export default theme;
