import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container 
} from "@mui/material";
import { useAuth } from "../auth/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#2196f3" }}> {/* Professional soft blue  */}
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              color: "inherit",
              fontWeight: 700,
            }}
          >
            NGO FUNDING
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {/* Public Links */}
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/campaigns">Campaigns</Button>
            <Button color="inherit" component={Link} to="/impact">Impact</Button>

            {/* Mandatory Always-Visible Donation CTA [cite: 184] */}
            <Button 
              variant="contained" 
              color="success" 
              component={Link} 
              to="/campaigns"
              sx={{ fontWeight: 'bold' }}
            >
              Donate Now
            </Button>

            {/* Admin Specific Links [cite: 27] */}
            {user?.role === "admin" && (
              <>
                <Button color="inherit" component={Link} to="/admin/dashboard">Dashboard</Button>
                <Button color="inherit" component={Link} to="/admin/create-campaign">Create</Button>
              </>
            )}

            {/* Auth Actions */}
            {!user ? (
              <Button color="inherit" component={Link} to="/login">Login</Button>
            ) : (
              <Button 
                onClick={handleLogout} 
                variant="outlined" 
                sx={{ color: "white", borderColor: "white", "&:hover": { borderColor: "#f44336", color: "#f44336" } }}
              >
                Logout
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;