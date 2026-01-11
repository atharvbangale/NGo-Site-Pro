import React, { useEffect, useState } from "react";
import { 
  Container, Typography, Box, Paper, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, Grid, Card, CardContent 
} from "@mui/material";
import api from "../api/axios"; // Ensure this axios instance includes the token in headers

const AdminDashboard = () => {
  const [donations, setDonations] = useState([]);
  const [stats, setStats] = useState({ total: 0, count: 0 });

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        // Headers should ideally be handled in your axios config (api.js)
        const res = await api.get("/donations");
        setDonations(res.data);
        
        // Calculate basic stats
        const total = res.data.reduce((sum, d) => sum + d.amount, 0);
        setStats({ total, count: res.data.length });
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchDonations();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
        Admin Dashboard
      </Typography>

      {/* 1. Quick Stats Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#e3f2fd', borderLeft: '5px solid #2196f3' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>Total Donations</Typography>
              <Typography variant="h4">₹{stats.total.toLocaleString()}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#e8f5e9', borderLeft: '5px solid #4caf50' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>Donors Count</Typography>
              <Typography variant="h4">{stats.count}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 2. Donation Tracking Table */}
      <Typography variant="h6" gutterBottom>Recent Donations</Typography>
      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "#f5f5f5" }}>
            <TableRow>
              <TableCell><strong>Donor Name</strong></TableCell>
              <TableCell><strong>Amount</strong></TableCell>
              <TableCell><strong>Campaign</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {donations.length > 0 ? (
              donations.map((d) => (
                <TableRow key={d._id} hover>
                  <TableCell>{d.name || "Anonymous"}</TableCell>
                  <TableCell>₹{d.amount}</TableCell>
                  <TableCell>{d.campaignTitle || "General Fund"}</TableCell>
                  <TableCell>{new Date(d.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Typography variant="body2" color="success.main">Completed</Typography>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">No donations found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AdminDashboard;