import React from 'react';
import { Box } from '@mui/material';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthFormContainer } from '../components/AuthFormContainer';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm';

export const ForgotPasswordPage = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AuthIllustration />
      <AuthFormContainer 
        title="Forgot Password" 
        description="Enter your email address and we'll send you a link to reset your password."
      >
        <ForgotPasswordForm />
      </AuthFormContainer>
    </Box>
  );
};
