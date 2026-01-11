import React from "react";
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Stack 
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { Link } from "react-router-dom";
import CampaignCard from "../Components/CampaignCard"; 

const Home = () => {
  const featuredCampaigns = [
    {
      _id: "1",
      title: "Primary School Books for Rural Areas",
      description: "Providing essential textbooks and stationery to children in remote villages.",
      currentAmount: 45000,
      goalAmount: 100000,
      images: ["https://images.unsplash.com/photo-1497633762265-9d179a990aa6"]
    }
  ];

  return (
    <Box>
      {/* 1. HERO SECTION */}
      <Box 
        sx={{ 
          background: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          py: { xs: 10, md: 20 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight="bold" gutterBottom>
            Empowering Children Through Education
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Your support provides the tools, books, and environments children need to thrive.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button 
              variant="contained" 
              color="success" 
              size="large" 
              component={Link} 
              to="/campaigns"
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', fontWeight: 'bold' }}
            >
              Donate Now
            </Button>
            <Button 
              variant="outlined" 
              sx={{ color: 'white', borderColor: 'white', px: 4 }}
              component={Link} 
              to="/about"
            >
              Our Mission
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* 2. IMPACT STATS */}
      <Container sx={{ py: 8 }}>
        {/* Change: Added 'container' prop and updated spacing */}
        <Grid container spacing={4} justifyContent="center">
          {[
            { label: "Children Helped", value: "10,000+", color: "#2196f3" },
            { label: "Partner Schools", value: "150+", color: "#4caf50" },
            { label: "Active Campaigns", value: "25", color: "#ff9800" }
          ].map((stat, index) => (
            // Change: Removed 'item' prop, changed xs=12 to size={12} or size={{xs: 12, sm: 4}}
            <Grid size={{ xs: 12, sm: 4 }} key={index}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 4, 
                  textAlign: 'center', 
                  borderRadius: 4, 
                  bgcolor: '#f8f9fa',
                  border: '1px solid #eee'
                }}
              >
                <Typography variant="h3" fontWeight="bold" sx={{ color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" fontWeight="medium">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 3. FEATURED CAMPAIGNS */}
      <Box sx={{ bgcolor: '#f0f4f8', py: 8 }}>
        <Container>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" fontWeight="bold">Featured Campaigns</Typography>
            <Button component={Link} to="/campaigns" color="primary">View All</Button>
          </Box>
          <Grid container spacing={4}>
            {featuredCampaigns.map((campaign) => (
              // Change: Updated to 'size' prop for responsive columns
              <Grid size={{ xs: 12, md: 4 }} key={campaign._id}>
                <CampaignCard campaign={campaign} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 4. CALL TO ACTION */}
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Want to make a bigger impact?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Join our global network of volunteers and help us coordinate education drives in your local community.
        </Typography>
        <Button variant="outlined" color="primary" size="large" component={Link} to="/volunteer">
          Become a Volunteer
        </Button>
      </Container>
    </Box>
  );
};

export default Home;