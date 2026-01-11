import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Container, Paper, Typography, TextField, Button, Box, 
  IconButton, InputAdornment, Grid, Dialog, DialogContent, 
  Zoom, Stack
} from "@mui/material";
import { 
  ArrowBackIosNew, 
  CheckCircle, 
  Security, 
  Favorite,
  Celebration 
} from "@mui/icons-material";

const Donate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState(1);
  const [openSuccess, setOpenSuccess] = useState(false);

  const presets = ["500", "1000", "2000", "5000"];

  const handleNext = (e) => {
    e.preventDefault();
    if (amount > 0 && name.trim()) setStep(2);
  };

  const handleConfirmDonation = async () => {
    try {
      await axios.post("http://localhost:5000/api/donations", {
        name: name.trim(),
        amount: Number(amount),
        campaignId: id,
      });
      // Open the beautiful success popup instead of alert
      setOpenSuccess(true);
    } 
    catch {
      alert("Donation failed. Please check your connection.");
    }
  };

  const handleCloseSuccess = () => {
    setOpenSuccess(false);
    navigate("/campaigns");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: "28px", border: "1px solid #e0e0e0", boxShadow: "0px 10px 30px rgba(0,0,0,0.05)" }}>
        
        {step === 1 ? (
          <Box component="form" onSubmit={handleNext}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: "#1a1a1a" }}>Donate now</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
              Your contribution helps us keep the project open and free for everyone.
            </Typography>

            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: "#666", letterSpacing: 0.5 }}>CHOOSE AN AMOUNT (INR)</Typography>
            
            {/* Grid v2 Fix: No 'item' prop, use 'size' instead */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {presets.map((val) => (
                <Grid size={{ xs: 6, sm: 3 }} key={val}>
                  <Box
                    onClick={() => setAmount(val)}
                    sx={{
                      py: 2,
                      textAlign: "center",
                      borderRadius: "16px",
                      cursor: "pointer",
                      border: amount === val ? "2px solid #FF6700" : "1px solid #e0e0e0",
                      bgcolor: amount === val ? "#FFF7F2" : "transparent",
                      color: amount === val ? "#FF6700" : "inherit",
                      fontWeight: "bold",
                      transition: "all 0.2s ease-in-out",
                      '&:hover': { bgcolor: "#fdfdfd", borderColor: "#FF6700" }
                    }}
                  >
                    ₹{val}
                  </Box>
                </Grid>
              ))}
            </Grid>

            <TextField
              fullWidth
              placeholder="Other amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              InputProps={{
                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                sx: { borderRadius: "16px", height: "60px", fontSize: "1.2rem", fontWeight: 600 }
              }}
              sx={{ mb: 3 }}
            />

            <TextField
              fullWidth
              label="Donor Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              variant="outlined"
              sx={{ mb: 4, '& .MuiOutlinedInput-root': { borderRadius: "16px" } }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              sx={{ 
                bgcolor: "#FF6700", py: 2, borderRadius: "16px", fontSize: "1.1rem", fontWeight: 700,
                textTransform: "none",
                boxShadow: "0px 8px 20px rgba(255, 103, 0, 0.3)",
                '&:hover': { bgcolor: "#e65c00" } 
              }}
            >
              Continue to Payment
            </Button>
          </Box>
        ) : (
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <IconButton onClick={() => setStep(1)} size="small" sx={{ bgcolor: "#f5f5f5" }}>
                <ArrowBackIosNew fontSize="small"/>
              </IconButton>
              <Typography variant="h6" sx={{ ml: 2, fontWeight: 700 }}>Scan & Pay</Typography>
            </Box>

            <Typography variant="h4" sx={{ fontWeight: 800, color: "#FF6700", mb: 3 }}>
              ₹{Number(amount).toLocaleString('en-IN')}
            </Typography>

            <Box sx={{ p: 2.5, bgcolor: "#fff", border: "2px dashed #FF6700", borderRadius: "24px", display: "inline-block", mb: 3 }}>
              <Box 
                component="img" 
                src="../../public/image.png" 
                alt="Payment QR" 
                sx={{ width: 220, height: 220, borderRadius: "12px" }} 
              />
            </Box>

            <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} sx={{ mb: 4, color: "#666" }}>
              <Security fontSize="small" color="success" />
              <Typography variant="caption" sx={{ fontWeight: 500 }}>Verified UPI Payment</Typography>
            </Stack>

            <Button
              fullWidth
              onClick={handleConfirmDonation}
              variant="contained"
              color="success"
              size="large"
              startIcon={<CheckCircle />}
              sx={{ py: 2, borderRadius: "16px", fontWeight: 700, textTransform: "none", fontSize: "1rem" }}
            >
              I have sent the money
            </Button>
          </Box>
        )}
      </Paper>

      {/* --- BEAUTIFUL SUCCESS POPUP --- */}
      <Dialog 
        open={openSuccess} 
        TransitionComponent={Zoom}
        keepMounted
        onClose={handleCloseSuccess}
        PaperProps={{
          sx: { borderRadius: "32px", p: 2, textAlign: "center", maxWidth: "400px" }
        }}
      >
        <DialogContent>
          <Box sx={{ position: "relative", mb: 2 }}>
            <Celebration sx={{ fontSize: 80, color: "#FF6700", opacity: 0.2, position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)" }} />
            <Favorite sx={{ fontSize: 60, color: "#f44336" }} />
          </Box>
          
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
            Thank you, {name.split(' ')[0]}!
          </Typography>
          
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Your donation of <strong>₹{amount}</strong> has been received. You are making a real difference!
          </Typography>

          <Button 
            fullWidth 
            variant="contained" 
            onClick={handleCloseSuccess}
            sx={{ 
              bgcolor: "#1a1a1a", 
              color: "#fff", 
              borderRadius: "14px", 
              py: 1.5,
              textTransform: "none",
              '&:hover': { bgcolor: "#000" }
            }}
          >
            Back to Campaigns
          </Button>
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default Donate;