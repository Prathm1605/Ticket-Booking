import React from 'react';
import { Box, Typography } from '@mui/material';

export const AuthIllustration = () => {
  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        p: 6,
        width: '50%',
      }}
    >
      <Box sx={{ maxWidth: 400, textAlign: 'center' }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Discover & Book Amazing Events
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.8 }}>
          Join our platform to securely book tickets for the best events, concerts, and shows around the world.
        </Typography>
        {/* We can place an actual image/illustration here later */}
      </Box>
    </Box>
  );
};
