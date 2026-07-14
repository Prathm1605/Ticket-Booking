import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { AppTextField, AppButton } from '../../../shared/components';
import { forgotPasswordSchema } from '../schemas/forgot-password.schema';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { ROUTES } from '../../../shared/constants/routes';
import { formatValidationErrors } from '../utils/auth.utils';
import { AUTH_MESSAGES } from '../constants/auth.constants';

export const ForgotPasswordForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { control, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const { mutate: requestReset, isPending } = useForgotPassword({
    onSuccess: () => setIsSubmitted(true),
    onError: (error) => formatValidationErrors(error, setError),
  });

  const onSubmit = (data) => {
    requestReset(data);
  };

  if (isSubmitted) {
    return (
      <Box sx={{ width: '100%', textAlign: 'center' }}>
        <Typography variant="body1" sx={{ mb: 4 }}>
          {AUTH_MESSAGES.FORGOT_PASSWORD_SUCCESS}
        </Typography>
        <Link component={RouterLink} to={ROUTES.LOGIN} variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
          Back to Login
        </Link>
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%' }}>
      {errors.root?.server && (
        <Box sx={{ mb: 2, color: 'error.main', typography: 'body2' }}>
          {errors.root.server.message}
        </Box>
      )}

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <AppTextField
            {...field}
            label="Email Address"
            autoComplete="email"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ mb: 4 }}
          />
        )}
      />

      <AppButton
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        loading={isPending}
        sx={{ mb: 3 }}
      >
        Send Reset Link
      </AppButton>

      <Box sx={{ textAlign: 'center' }}>
        <Link component={RouterLink} to={ROUTES.LOGIN} variant="body2" color="text.secondary">
          Remember your password? <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>Log in</Box>
        </Link>
      </Box>
    </Box>
  );
};
