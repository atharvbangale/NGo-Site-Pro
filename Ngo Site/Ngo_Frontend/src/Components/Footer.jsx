import React from "react";
import { Box, Container, Grid, Typography, Link, Divider, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import LockIcon from "@mui/icons-material/Lock";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#2196f3", // Mandatory soft blue color [cite: 60]
        color: "white",
        py: 6,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Section 1: Impact & Trust */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              NGO Name
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Dedicated to children's education funding[cite: 2, 8]. 
              Your support builds a brighter future.
            </Typography>
            <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1 }}>
              <LockIcon fontSize="small" />
              <Typography variant="caption">SSL Secured </Typography>
            </Box>
          </Grid>

          {/* Section 2: Quick Links */}
          <Grid item xs={6} md={2}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Links
            </Typography>
            <Stack spacing={1}>
              <Link component={RouterLink} to="/" color="inherit">Home</Link>
              <Link component={RouterLink} to="/campaigns" color="inherit">Campaigns</Link>
              <Link component={RouterLink} to="/impact" color="inherit">Impact</Link>
            </Stack>
          </Grid>

          {/* Section 3: Transparency [cite: 10, 25] */}
          <Grid item xs={6} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Transparency
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2">Reg No: 12345-NGO</Typography>
              <Link href="#" color="inherit">Annual Reports (PDF) </Link>
            </Stack>
          </Grid>

          {/* Section 4: Contact [cite: 26, 94] */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Contact
            </Typography>
            <Typography variant="body2">123 Education Lane, Delhi</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="caption" display="block">Accepted Payments: [cite: 187]</Typography>
              <Typography variant="body2" fontWeight="bold">Razorpay | Stripe [cite: 155, 156]</Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, bgcolor: "rgba(255,255,255,0.2)" }} />

        <Box sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} NGO Website. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;