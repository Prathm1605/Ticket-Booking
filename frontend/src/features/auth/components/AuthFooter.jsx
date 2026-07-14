import React from 'react';
import { Box, Typography } from '@mui/material';

export const AuthFooter = () => {
  return (
    <Box sx={{ mt: 6, textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Ticket Booking System. All rights reserved.
      </Typography>
    </Box>
  );
};
