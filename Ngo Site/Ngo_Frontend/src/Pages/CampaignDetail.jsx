import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Container, Grid, Typography, Box, Button, 
  Paper, Divider, LinearProgress, Chip, CircularProgress 
} from "@mui/material";
import { AccessTime, AccountBalanceWallet, Group, Share } from "@mui/icons-material";
import api from "../api/axios";

const CampaignDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const res = await api.get(`/campaigns/${id}`);
        setCampaign(res.data);
      } catch (err) {
        console.error("Error fetching campaign:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaign();
  }, [id]);

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
      <CircularProgress />
    </Box>
  );

  if (!campaign) return <Typography variant="h5" textAlign="center">Campaign not found</Typography>;

  const progress = Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100);

  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={5}>
        {/* Left Side: Image & Description */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Box 
            component="img" 
            src={campaign.image || "https://placehold.co/800x450"} 
            sx={{ width: '100%', borderRadius: 4, mb: 3, boxShadow: 2 }} 
          />
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {campaign.title}
          </Typography>
          <Chip label={campaign.category} color="primary" sx={{ mb: 2 }} />
          <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
            {campaign.description}
          </Typography>
          
          <Divider sx={{ my: 4 }} />
          
          <Typography variant="h6" fontWeight="bold" gutterBottom>About this campaign</Typography>
          <Typography variant="body2" color="text.secondary">
            This initiative was launched to support the {campaign.category} needs of the community. 
            Every donation is tracked transparently and goes directly towards the materials and logistics required.
          </Typography>
        </Grid>

        {/* Right Side: Donation Box */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper elevation={4} sx={{ p: 4, borderRadius: 4, position: 'sticky', top: 20 }}>
            <Typography variant="h5" fontWeight="bold" color="primary">
              ₹{campaign.currentAmount.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              raised of ₹{campaign.goalAmount.toLocaleString()} goal
            </Typography>
            
            <LinearProgress 
              variant="determinate" 
              value={progress} 
              sx={{ height: 10, borderRadius: 5, my: 2 }} 
            />

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid size={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Group color="action" />
                  <Typography variant="body2">142 Donors</Typography>
                </Box>
              </Grid>
              <Grid size={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTime color="action" />
                  <Typography variant="body2">12 Days Left</Typography>
                </Box>
              </Grid>
            </Grid>

            <Button 
              variant="contained" 
              fullWidth 
              size="large" 
              onClick={() => navigate(`/donate/${campaign._id}`)}
              sx={{ py: 1.5, mb: 2, fontWeight: 'bold', fontSize: '1.1rem' }}
            >
              Donate Now
            </Button>
            
            <Button 
              variant="outlined" 
              fullWidth 
              startIcon={<Share />}
              sx={{ py: 1 }}
            >
              Share Campaign
            </Button>

            <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <AccountBalanceWallet fontSize="small" color="success" />
                <Typography variant="caption" fontWeight="bold">
                  Secure Payment Guarantee
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CampaignDetail;