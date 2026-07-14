import React from 'react';
import { Box } from '@mui/material';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthFormContainer } from '../components/AuthFormContainer';
import { ResetPasswordForm } from '../components/ResetPasswordForm';

export const ResetPasswordPage = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AuthIllustration />
      <AuthFormContainer 
        title="Create New Password" 
        description="Your new password must be different from previous used passwords."
      >
        <ResetPasswordForm />
      </AuthFormContainer>
    </Box>
  );
};
