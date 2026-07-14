import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../shared/constants/routes';

export const HeroBanner = () => {
  const navigate = useNavigate();

  return (
    <Box 
      sx={{ 
        bgcolor: 'primary.dark', 
        color: 'primary.contrastText',
        py: { xs: 8, md: 12 },
        borderRadius: 3,
        mb: 6,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', // Generic fallback gradient
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h2" component="h1" fontWeight={800} gutterBottom>
          Discover Amazing Events
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}>
          Book tickets for movies, concerts, plays, and sports events happening near you.
        </Typography>
        <Button 
          variant="contained" 
          color="secondary" 
          size="large"
          onClick={() => navigate(ROUTES.EVENTS || '/events')}
          sx={{ px: 4, py: 1.5, fontWeight: 700, borderRadius: 8 }}
        >
          Browse All Events
        </Button>
      </Container>
    </Box>
  );
};
