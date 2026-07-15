import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { AuthFormContainer } from '../../auth/components/AuthFormContainer';
import { VerificationSuccess } from '../components/VerificationSuccess';
import { AppLoader, AppButton } from '../../../shared/components';
import { useVerifyEmail } from '../hooks/useVerifyEmail';
import { ROUTES } from '../../../shared/constants/routes';
import { useNavigate } from 'react-router-dom';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const { mutate: verify, isPending, isSuccess, isError, error } = useVerifyEmail();

  useEffect(() => {
    if (token) {
      verify(token);
    }
  }, [token, verify]);

  if (!token) {
    return (
      <AuthFormContainer title="Verification Error">
        <Box sx={{ textAlign: 'center' }}>
          <Typography color="error" gutterBottom>
            Invalid or missing verification token.
          </Typography>
          <AppButton onClick={() => navigate(ROUTES.LOGIN)} sx={{ mt: 2 }}>
            Back to Login
          </AppButton>
        </Box>
      </AuthFormContainer>
    );
  }

  if (isPending) {
    return (
      <AuthFormContainer title="Verifying Email...">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <AppLoader />
        </Box>
      </AuthFormContainer>
    );
  }

  if (isSuccess) {
    return (
      <AuthFormContainer title="">
        <VerificationSuccess />
      </AuthFormContainer>
    );
  }

  if (isError) {
    return (
      <AuthFormContainer title="Verification Failed">
        <Box sx={{ textAlign: 'center' }}>
          <Typography color="error" gutterBottom>
            {error?.message || 'The verification link has expired or is invalid.'}
          </Typography>
          <AppButton onClick={() => navigate(ROUTES.REGISTER)} sx={{ mt: 2 }}>
            Register Again
          </AppButton>
          <AppButton onClick={() => navigate(ROUTES.LOGIN)} variant="outlined" sx={{ mt: 2, ml: 2 }}>
            Back to Login
          </AppButton>
        </Box>
      </AuthFormContainer>
    );
  }

  return null;
};

export default VerifyEmailPage;
