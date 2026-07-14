import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';

const ErrorLayout = () => {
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
      <Outlet />
    </Box>
  );
};

export default ErrorLayout;
