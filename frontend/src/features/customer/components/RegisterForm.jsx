import React from 'react';
import PropTypes from 'prop-types';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Typography, Link, FormControlLabel, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { AppTextField, AppButton, AppCheckbox } from '../../../shared/components';
import { PasswordField } from '../../auth/components/PasswordField';
import { registerSchema } from '../schemas/register.schema';
import { useRegister } from '../hooks/useRegister';
import { ROUTES } from '../../../shared/constants/routes';
import { formatValidationErrors } from '../../auth/utils/auth.utils';
import { calculatePasswordStrength } from '../../auth/utils/auth.utils';

export const RegisterForm = ({ onSuccess }) => {
  const { control, handleSubmit, setError, watch, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  });

  const password = watch('password');
  const strength = calculatePasswordStrength(password);
  const getStrengthColor = () => {
    if (!password) return 'divider';
    if (strength <= 1) return 'error.main';
    if (strength === 2) return 'warning.main';
    if (strength === 3) return 'info.main';
    return 'success.main';
  };

  const { mutate: register, isPending } = useRegister({
    onSuccess: (data, variables) => {
      onSuccess(variables.email);
    },
    onError: (error) => formatValidationErrors(error, setError),
  });

  const onSubmit = (data) => {
    // Backend expects 'name' instead of firstName and lastName
    const payload = {
      name: `${data.firstName} ${data.lastName}`.trim(),
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword
    };
    if (data.phoneNumber) {
      payload.phoneNumber = data.phoneNumber;
    }
    register(payload);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%' }}>
      {errors.root?.server && (
        <Box sx={{ mb: 2, color: 'error.main', typography: 'body2' }}>
          {errors.root.server.message}
        </Box>
      )}

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6}>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <AppTextField
                {...field}
                label="First Name"
                autoComplete="given-name"
                fullWidth
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <AppTextField
                {...field}
                label="Last Name"
                autoComplete="family-name"
                fullWidth
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            )}
          />
        </Grid>
      </Grid>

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
            sx={{ mb: 2 }}
          />
        )}
      />

      <Controller
        name="phoneNumber"
        control={control}
        render={({ field }) => (
          <AppTextField
            {...field}
            label="Phone Number (Optional)"
            autoComplete="tel"
            fullWidth
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber?.message}
            sx={{ mb: 2 }}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <Box sx={{ mb: 2 }}>
            <PasswordField
              {...field}
              label="Password"
              autoComplete="new-password"
              fullWidth
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            {password && (
              <Box sx={{ mt: 1, display: 'flex', gap: 1, height: 4 }}>
                {[1, 2, 3, 4].map((level) => (
                  <Box 
                    key={level} 
                    sx={{ 
                      flex: 1, 
                      bgcolor: level <= strength ? getStrengthColor() : 'divider',
                      borderRadius: 1,
                      transition: 'background-color 0.3s ease'
                    }} 
                  />
                ))}
              </Box>
            )}
          </Box>
        )}
      />

      <Controller
        name="confirmPassword"
        control={control}
        render={({ field }) => (
          <PasswordField
            {...field}
            label="Confirm Password"
            autoComplete="new-password"
            fullWidth
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            sx={{ mb: 2 }}
          />
        )}
      />

      <Controller
        name="termsAccepted"
        control={control}
        render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
          <Box sx={{ mb: 3 }}>
            <FormControlLabel
              control={<AppCheckbox checked={value} onChange={onChange} inputRef={ref} />}
              label={
                <Typography variant="body2">
                  I accept the <Link href="#" underline="hover">Terms and Conditions</Link>
                </Typography>
              }
            />
            {error && <Typography variant="caption" color="error">{error.message}</Typography>}
          </Box>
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
        Sign Up
      </AppButton>

      <Box sx={{ textAlign: 'center' }}>
        <Link component={RouterLink} to={ROUTES.LOGIN} variant="body2" color="text.secondary">
          Already have an account? <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>Sign in</Box>
        </Link>
      </Box>
    </Box>
  );
};

RegisterForm.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};