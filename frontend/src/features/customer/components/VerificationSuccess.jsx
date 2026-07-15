import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppButton } from '../../../shared/components';
import { ROUTES } from '../../../shared/constants/routes';
import { CUSTOMER_MESSAGES } from '../constants/customer.constants';

export const VerificationSuccess = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Box 
        sx={{ 
          width: 64, 
          height: 64, 
          borderRadius: '50%', 
          bgcolor: 'success.light', 
          color: 'success.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 3
        }}
      >
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: 32, height: 32 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </Box>
      <Typography variant="h5" gutterBottom fontWeight={600}>
        Email Verified!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {CUSTOMER_MESSAGES.VERIFY_SUCCESS}
      </Typography>
      <AppButton 
        variant="contained" 
        size="large"
        onClick={() => navigate(ROUTES.LOGIN)}
        fullWidth
      >
        Continue to Login
      </AppButton>
    </Box>
  );
};
