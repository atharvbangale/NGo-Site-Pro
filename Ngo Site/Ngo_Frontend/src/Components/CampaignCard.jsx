import React from "react";
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box, 
  LinearProgress,
  Chip
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();

  // Ensure numeric values to prevent crashes
  const current = campaign.currentAmount ?? 0;
  const goal = campaign.goalAmount ?? 1; 
  const progress = Math.min((current / goal) * 100, 100);

  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        height: '100%', // Makes cards in a row equal height
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3, 
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
        "&:hover": { transform: "translateY(-5px)" }
      }}
    >
      {/* Category Ribbon */}
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="180"
          // Updated to use campaign.image (singular) and fixed fallback URL
          image={campaign.image || "https://placehold.co/400x200?text=NGO+Campaign"}
          alt={campaign.title || "Campaign"}
          sx={{ objectFit: 'cover' }}
        />
        {campaign.category && (
          <Chip 
            label={campaign.category} 
            size="small" 
            color="secondary"
            sx={{ 
              position: 'absolute', 
              top: 10, 
              right: 10, 
              fontWeight: 'bold',
              bgcolor: 'rgba(255,255,255,0.9)',
              color: 'primary.main'
            }} 
          />
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" fontWeight="bold" noWrap>
          {campaign.title || "Untitled Campaign"}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 40, overflow: 'hidden' }}>
          {campaign.description?.substring(0, 80)}...
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" fontWeight="bold">
              Raised: ₹{current.toLocaleString()}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Goal: ₹{goal.toLocaleString()}
            </Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{ 
              height: 8, 
              borderRadius: 5,
              backgroundColor: "#e0e0e0",
              "& .MuiLinearProgress-bar": { 
                backgroundColor: progress >= 100 ? "#4caf50" : "#2196f3" 
              }
            }} 
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
          <Button 
            variant="contained" 
            fullWidth 
            color="primary"
            onClick={() => navigate(`/donate/${campaign._id}`)}
            sx={{ fontWeight: 'bold', textTransform: 'none' }}
          >
            Donate
          </Button>
          <Button 
            variant="outlined" 
            fullWidth
            onClick={() => navigate(`/campaign/${campaign._id}`)}
            sx={{ textTransform: 'none' }}
          >
            Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CampaignCard;