import React from 'react';
import { Box, Typography } from '@mui/material';
import { ROUTES } from '../../../shared/constants/routes';
import { useNavigate } from 'react-router-dom';

export const AuthHeader = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ mb: 4, textAlign: 'left' }}>
      <Typography 
        variant="h5" 
        color="primary" 
        fontWeight={800}
        sx={{ cursor: 'pointer', display: 'inline-block' }}
        onClick={() => navigate(ROUTES.HOME)}
      >
        Ticket Booking
      </Typography>
    </Box>
  );
};
