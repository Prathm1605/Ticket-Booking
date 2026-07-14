import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppButton } from '../../../shared/components';
import { PasswordField } from './PasswordField';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';
import { resetPasswordSchema } from '../schemas/reset-password.schema';
import { useResetPassword } from '../hooks/useResetPassword';
import { ROUTES } from '../../../shared/constants/routes';
import { formatValidationErrors } from '../utils/auth.utils';

export const ResetPasswordForm = () => {
  const navigate = useNavigate();

  const { control, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const { mutate: resetPassword, isPending } = useResetPassword({
    onSuccess: () => navigate(ROUTES.LOGIN),
    onError: (error) => formatValidationErrors(error, setError),
  });

  const onSubmit = (data) => {
    // Note: token should be grabbed from URL params in reality
    resetPassword({ ...data, token: 'mock-token' });
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%' }}>
      {errors.root?.server && (
        <Box sx={{ mb: 2, color: 'error.main', typography: 'body2' }}>
          {errors.root.server.message}
        </Box>
      )}

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <Box sx={{ mb: 3 }}>
            <PasswordField
              {...field}
              label="New Password"
              autoComplete="new-password"
              fullWidth
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            <PasswordStrengthIndicator password={field.value} />
          </Box>
        )}
      />

      <Controller
        name="confirmPassword"
        control={control}
        render={({ field }) => (
          <PasswordField
            {...field}
            label="Confirm New Password"
            autoComplete="new-password"
            fullWidth
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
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
      >
        Reset Password
      </AppButton>
    </Box>
  );
};
