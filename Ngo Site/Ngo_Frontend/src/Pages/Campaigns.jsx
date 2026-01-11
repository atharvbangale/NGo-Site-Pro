import React, { useState, useEffect } from "react";
import { 
  Container, 
  Typography, 
  Box, 
  Stack, 
  Chip,Grid, 
  CircularProgress 
} from "@mui/material";
import CampaignCard from "../Components/CampaignCard";
import api from "../api/axios";

const Campaigns = () => {
  const [allCampaigns, setAllCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const res = await api.get("/campaigns");
        setAllCampaigns(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const filteredData = filter === "All" 
    ? allCampaigns 
    : allCampaigns.filter(c => c.category === filter);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
        <CircularProgress sx={{ color: '#FF6700' }} />
      </Box>
    );
  }

  return (
    <Container sx={{ py: 8 }}>
      <Box sx={{ mb: 6, textAlign: "center" }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom sx={{ color: '#1a1a1a' }}>
          Our Active Campaigns
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Transparency is our priority. Track every rupee donated.
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 6, flexWrap: "wrap", gap: 1 }}>
        {["All", "Education", "Health", "Rural"].map((cat) => (
          <Chip
            key={cat}
            label={cat}
            clickable
            // MIUI styling for chips
            color={filter === cat ? "primary" : "default"}
            onClick={() => setFilter(cat)}
            sx={{ 
              px: 2, 
              py: 2.5, 
              fontSize: '0.95rem', 
              fontWeight: 600,
              borderRadius: '12px',
              transition: '0.2s',
              ...(filter === cat && { bgcolor: '#FF6700 !important' })
            }}
          />
        ))}
      </Stack>

      {/* Fixed Grid v2 Implementation */}
      <Grid container spacing={4}>
        {filteredData.length > 0 ? (
          filteredData.map((campaign) => (
            <Grid key={campaign._id || Math.random()} size={{ xs: 12, sm: 6, md: 4 }}>
              <CampaignCard campaign={campaign} />
            </Grid>
          ))
        ) : (
          <Box sx={{ width: '100%', textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary">No campaigns found in this category.</Typography>
          </Box>
        )}
      </Grid>
    </Container>
  );
};

export default Campaigns;