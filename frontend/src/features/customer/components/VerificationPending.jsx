import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppButton } from '../../../shared/components';
import { ROUTES } from '../../../shared/constants/routes';
import { ResendVerificationForm } from './ResendVerificationForm';

export const VerificationPending = ({ email }) => {
  const navigate = useNavigate();
  const [showResend, setShowResend] = useState(false);

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom fontWeight={600}>
        Check your email
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        We&apos;ve sent a verification link to <Box component="span" fontWeight={600}>{email}</Box>. 
        Please verify your email address to continue.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <AppButton 
          variant="contained" 
          onClick={() => window.open('https://mail.google.com', '_blank')}
        >
          Open Email
        </AppButton>
        
        <AppButton 
          variant="outlined" 
          onClick={() => navigate(ROUTES.LOGIN)}
        >
          Go to Login
        </AppButton>

        {!showResend ? (
          <AppButton 
            variant="text" 
            onClick={() => setShowResend(true)}
          >
            Didn&apos;t receive an email? Resend verification
          </AppButton>
        ) : (
          <Box sx={{ mt: 2, p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              Resend Verification Link
            </Typography>
            <ResendVerificationForm initialEmail={email} />
          </Box>
        )}

        <AppButton 
          variant="text" 
          color="error"
          onClick={() => window.location.reload()}
          sx={{ mt: 2 }}
        >
          Change Email Address
        </AppButton>
      </Box>
    </Box>
  );
};

VerificationPending.propTypes = {
  email: PropTypes.string.isRequired,
};