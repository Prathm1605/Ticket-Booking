import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Container, Button } from '@mui/material';
import { ROUTES } from '../../shared/constants/routes';

const PublicLayout = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="inherit" elevation={1}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography 
              variant="h6" 
              sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main', cursor: 'pointer' }}
              onClick={() => navigate(ROUTES.HOME)}
            >
              Ticket Booking
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button color="inherit" onClick={() => navigate(ROUTES.LOGIN)}>Login</Button>
              <Button variant="contained" color="primary" onClick={() => navigate(ROUTES.REGISTER)}>Sign Up</Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', bgcolor: 'background.paper', mt: 'auto' }}>
        <Typography variant="body2" color="text.secondary">
          © 2026 Ticket Booking System. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default PublicLayout;
