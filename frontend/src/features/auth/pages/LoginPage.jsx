import React from 'react';
import { Box } from '@mui/material';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthFormContainer } from '../components/AuthFormContainer';
import { LoginForm } from '../components/LoginForm';

export const LoginPage = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AuthIllustration />
      <AuthFormContainer 
        title="Welcome Back" 
        description="Please sign in to access your account"
      >
        <LoginForm />
      </AuthFormContainer>
    </Box>
  );
};
