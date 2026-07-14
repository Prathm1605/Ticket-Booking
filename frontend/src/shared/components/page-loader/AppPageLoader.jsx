import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

/**
 * AppPageLoader
 * 
 * Dedicated full-page loading component used inside Suspense boundaries.
 */
const AppPageLoader = () => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        width: '100vw',
        bgcolor: 'background.default'
      }}
    >
      <CircularProgress size={48} color="primary" />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Loading Application...
      </Typography>
    </Box>
  );
};

export default AppPageLoader;
