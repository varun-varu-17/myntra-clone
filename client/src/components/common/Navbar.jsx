import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Badge,
  InputBase,
  Menu,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  console.log(cartCount);
  

  const role = user?.role;

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (role !== "USER") return;
    if (!location.pathname.startsWith("/products")) return;

    const timer = setTimeout(() => {
      if (searchText.trim()) {
        navigate(`/products?search=${searchText}`);
      } else {
        navigate("/products");
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText, location.pathname, navigate, role]);

  useEffect(() => {
    if (!location.pathname.startsWith("/products")) {
      setSearchText("");
    }
  }, [location.pathname]);

  const handleProfileClick = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between", minHeight: 64 }}>
        <Typography
          sx={{ fontWeight: 900, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          MYNTRA
        </Typography>

        {role === "USER" && (
          <Box sx={{ display: "flex", gap: 3 }}>
            {["MEN", "WOMEN", "KIDS"].map((item) => (
              <Button
                key={item}
                sx={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#282c3f",
                  "&:hover": {
                    color: "#ff3f6c",
                    backgroundColor: "transparent",
                  },
                }}
                onClick={() => navigate("/products")}
              >
                {item}
              </Button>
            ))}
          </Box>
        )}

        {role === "USER" && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#f5f5f6",
              px: 2,
              py: 0.5,
              borderRadius: 1,
              width: 320,
            }}
          >
            <SearchIcon sx={{ color: "#999" }} />
            <InputBase
              placeholder="Search for products, brands..."
              sx={{ ml: 1, flex: 1 }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={handleProfileClick}>
            <AccountCircleIcon />
          </IconButton>

          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            {!user && (
              <MenuItem
                onClick={() => {
                  navigate("/login");
                  handleClose();
                }}
              >
                Login / Signup
              </MenuItem>
            )}

            {role === "USER" && (
              <MenuItem
                onClick={() => {
                  navigate("/profile");
                  handleClose();
                }}
              >
                Profile
              </MenuItem>
            )}

            {role === "USER" && (
              <MenuItem
                onClick={() => {
                  navigate("/orders");
                  handleClose();
                }}
              >
                My Orders
              </MenuItem>
            )}

            {role === "ADMIN" && (
              <MenuItem
                onClick={() => {
                  navigate("/admin/orders");
                  handleClose();
                }}
              >
                Admin Orders
              </MenuItem>
            )}

            {role === "ADMIN" && (
              <MenuItem
                onClick={() => {
                  navigate("/admin/sellers");
                  handleClose();
                }}
              >
                Admin Sellers
              </MenuItem>
            )}

            {role === "ADMIN" && (
              <MenuItem
                onClick={() => {
                  navigate("/admin/products");
                  handleClose();
                }}
              >
                Admin Products
              </MenuItem>
            )}

            

            {role === "SELLER" && (
              <MenuItem
                onClick={() => {
                  navigate("/seller/dashboard");
                  handleClose();
                }}
              >
                Seller Dashboard
              </MenuItem>
            )}

            {user && (
              <MenuItem
                onClick={() => {
                  logout();
                  navigate("/login");
                  handleClose();
                }}
              >
                Logout
              </MenuItem>
            )}
          </Menu>

          {role === "USER" && (
            <>
              <IconButton onClick={() => navigate("/wishlist")}>
                <Badge badgeContent={wishlistCount} color="error">
                  <FavoriteBorderIcon />
                </Badge>
              </IconButton>

              <IconButton onClick={() => navigate("/cart")}>
                <Badge badgeContent={cartCount} color="primary">
                  <ShoppingBagIcon />
                </Badge>
              </IconButton>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
