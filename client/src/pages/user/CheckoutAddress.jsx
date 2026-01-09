import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Divider,
  Radio,
  Stack,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "../../api/axios";

const fields = [
  { name: "name", label: "Full Name" },
  { name: "phone", label: "Phone Number" },
  { name: "addressLine", label: "Address" },
  { name: "city", label: "City" },
  { name: "pincode", label: "Pincode" },
];

export default function CheckoutAddress() {
  const navigate = useNavigate();
  const location = useLocation();
  const total = location.state?.total;

  /* 🔐 AUTH SAFETY */
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    navigate("/login");
    return null;
  }

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    addressLine: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  /* ---------------- LOAD SAVED ADDRESSES ---------------- */

  useEffect(() => {
    axios
      .get("/addresses/my")
      .then((res) => setSavedAddresses(res.data || []))
      .catch((err) => console.error(err));
  }, []);

  /* ---------------- VALIDATION ---------------- */

  const validateField = (name, value) => {
    if (!value.trim()) return "Required";

    if (name === "phone" && !/^\d{10}$/.test(value))
      return "Enter valid 10-digit phone number";

    if (name === "pincode" && !/^\d{6}$/.test(value))
      return "Enter valid 6-digit pincode";

    return "";
  };

  const validateForm = () => {
    const err = {};
    fields.forEach((f) => {
      const e = validateField(f.name, address[f.name]);
      if (e) err[f.name] = e;
    });
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ---------------- CONTINUE ---------------- */

  const handleContinue = async () => {
    setLoading(true);

    try {
      let finalAddress;

      /* ✅ EXISTING ADDRESS */
      if (selectedAddressId) {
        const selected = savedAddresses.find(
          (a) => a._id === selectedAddressId
        );

        finalAddress = {
          name: selected.name,
          phone: selected.phone,
          addressLine: selected.addressLine,
          city: selected.city,
          pincode: selected.pincode,
        };
      }
      /* ✅ NEW ADDRESS */
      else {
        if (!validateForm()) {
          setLoading(false);
          return;
        }

        const res = await axios.post("/addresses", address);

        finalAddress = {
          name: res.data.name,
          phone: res.data.phone,
          addressLine: res.data.addressLine,
          city: res.data.city,
          pincode: res.data.pincode,
        };
      }

      /* 🔥 STORE CLEAN SNAPSHOT */
      localStorage.setItem(
        "checkoutAddress",
        JSON.stringify(finalAddress)
      );

      navigate("/checkout/payment", { state: { total } });
    } catch (err) {
      console.error(err);
      alert("Failed to continue");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <Box p={3} maxWidth={600} mx="auto">
      <Typography variant="h6" mb={2}>
        Select Delivery Address
      </Typography>

      {/* SAVED ADDRESSES */}
      {savedAddresses.map((addr) => (
        <Paper
          key={addr._id}
          sx={{
            p: 2,
            mb: 1,
            border:
              selectedAddressId === addr._id
                ? "2px solid #1976d2"
                : "1px solid #ddd",
            cursor: "pointer",
          }}
          onClick={() => {
            setSelectedAddressId(addr._id);
            setShowNewForm(false);
          }}
        >
          <Stack direction="row" spacing={2}>
            <Radio checked={selectedAddressId === addr._id} />
            <Box>
              <Typography fontWeight={600}>
                {addr.name} ({addr.phone})
              </Typography>
              <Typography>
                {addr.addressLine}, {addr.city} - {addr.pincode}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}

      <Divider sx={{ my: 2 }} />

      {/* ADD NEW ADDRESS */}
      <Button
        variant="outlined"
        fullWidth
        onClick={() => {
          setShowNewForm(true);
          setSelectedAddressId(null);
        }}
      >
        + Add New Address
      </Button>

      {showNewForm && (
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography fontWeight={600}>
            New Address
          </Typography>

          {fields.map((field) => (
            <TextField
              key={field.name}
              name={field.name}
              label={field.label}
              fullWidth
              margin="normal"
              value={address[field.name]}
              error={!!errors[field.name]}
              helperText={errors[field.name]}
              onChange={(e) => {
                const { name, value } = e.target;
                setAddress((prev) => ({
                  ...prev,
                  [name]: value,
                }));
                setErrors((prev) => ({
                  ...prev,
                  [name]: validateField(name, value),
                }));
              }}
            />
          ))}
        </Paper>
      )}

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3, py: 1.4, fontWeight: 700 }}
        onClick={handleContinue}
        disabled={loading}
      >
        {loading ? "Please wait..." : "Deliver Here"}
      </Button>
    </Box>
  );
}
