import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import { useAuth } from "../auth/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: email.trim(),
          password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      login(res.data.user, res.data.token);

      // ✅ Save auth data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ Role-based redirect
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(120deg, #f1f8ff 0%, #dbeafe 100%)",
        px: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 380,
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          fontWeight={700}
          color="primary"
          gutterBottom
        >
          NGO Portal
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          fontSize={14}
          mb={2}
        >
          Sign in to continue
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box component="form" onSubmit={handleLogin}>
          <TextField
            label="Email Address"
            type="email"
            fullWidth
            required
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            margin="normal"
            onChange={(e) => setPassword(e.target.value)}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />

          <Button
            type="submit"
            fullWidth
            size="large"
            variant="contained"
            sx={{
              mt: 3,
              py: 1.4,
              borderRadius: 3,
              fontWeight: 600,
              textTransform: "none",
              background:
                "linear-gradient(90deg, #2563eb, #1d4ed8)",
              "&:hover": {
                background:
                  "linear-gradient(90deg, #1d4ed8, #1e40af)",
              },
            }}
          >
            Login
          </Button>
        </Box>

        <Typography align="center" mt={3} fontSize={14}>
          Don’t have an account?{" "}
          <Box
            component="span"
            onClick={() => navigate("/register")}
            sx={{
              color: "primary.main",
              fontWeight: 600,
              cursor: "pointer",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Register
          </Box>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
