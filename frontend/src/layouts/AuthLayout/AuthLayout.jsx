import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { ROUTES } from '../../shared/constants/routes';

const AuthLayout = () => {
  const navigate = useNavigate();

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        minHeight: '100vh', 
        bgcolor: 'background.default',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2
      }}
    >
      <Box sx={{ position: 'absolute', top: 24, left: 24 }}>
        <Typography 
          variant="h6" 
          fontWeight={700} 
          color="primary" 
          sx={{ cursor: 'pointer' }}
          onClick={() => navigate(ROUTES.HOME)}
        >
          Ticket Booking
        </Typography>
      </Box>
      <Outlet />
    </Box>
  );
};

export default AuthLayout;
