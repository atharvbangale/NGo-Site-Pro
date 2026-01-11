import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Dialog,
  DialogContent,
  Slide,
} from "@mui/material";

// Slide down animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register-user", {
        name: name.trim(),
        email: email.trim(),
        password,
      });

      // ✅ Open success modal
      setSuccessOpen(true);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      {/* ===== PAGE ===== */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
          px: 2,
        }}
      >
        <Card sx={{ width: 380, boxShadow: 6, borderRadius: 3 }}>
          <CardContent>
            <Typography
              variant="h5"
              textAlign="center"
              gutterBottom
              fontWeight="bold"
            >
              NGO Registration
            </Typography>

            <Typography
              variant="body2"
              textAlign="center"
              color="text.secondary"
              mb={2}
            >
              Join us and help make a difference
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Full Name"
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                margin="normal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 2, borderRadius: 2 }}
              >
                Register
              </Button>
            </Box>

            {/* 🔹 LOGIN BUTTON AT BOTTOM */}
            <Typography align="center" mt={2} fontSize={14}>
              Already have an account?{" "}
              <Box
                component="span"
                sx={{
                  color: "primary.main",
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => navigate("/login")}
              >
                Login
              </Box>
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* ===== SUCCESS MODAL ===== */}
      <Dialog
        open={successOpen}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setSuccessOpen(false)}
      >
        <DialogContent sx={{ textAlign: "center", p: 4 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            🎉 Registration Successful
          </Typography>

          <Typography color="text.secondary" mb={3}>
            Your account has been created successfully.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/login")}
            sx={{ borderRadius: 2 }}
          >
            Go to Login
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Register;
