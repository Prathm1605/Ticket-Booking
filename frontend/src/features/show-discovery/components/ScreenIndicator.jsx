import React from 'react';
import { Box, Typography } from '@mui/material';

export const ScreenIndicator = () => {
  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 6 }}>
      <Box 
        sx={{
          width: '80%',
          maxWidth: 600,
          height: 10,
          bgcolor: 'divider',
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
          boxShadow: '0 -4px 10px rgba(0,0,0,0.1)',
          mb: 2
        }}
      />
      <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 4 }}>
        SCREEN THIS WAY
      </Typography>
    </Box>
  );
};
