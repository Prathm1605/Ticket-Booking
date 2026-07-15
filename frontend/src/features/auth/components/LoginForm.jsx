import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Link, FormControlLabel } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { AppTextField, AppButton, AppCheckbox } from '../../../shared/components';
import { PasswordField } from './PasswordField';
import { loginSchema } from '../schemas/login.schema';
import { useLogin } from '../hooks/useLogin';
import { ROUTES } from '../../../shared/constants/routes';
import { formatValidationErrors, mapCurrentUser, getDefaultRedirect } from '../utils/auth.utils';
import { useAuthStore } from '../store/useAuthStore';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const { control, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const { mutate: login, isPending } = useLogin({
    onSuccess: (data) => {
      if (data?.user) {
        const user = mapCurrentUser(data.user);
        setUser(user);
        navigate(getDefaultRedirect(user), { replace: true });
      }
    },
    onError: (error) => formatValidationErrors(error, setError),
  });

  const onSubmit = (data) => {
    login(data);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%' }}>
      {/* Global Form Error (from root 'server' or 'root') */}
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
            sx={{ mb: 3 }}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <PasswordField
            {...field}
            label="Password"
            autoComplete="current-password"
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{ mb: 1 }}
          />
        )}
      />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Controller
          name="rememberMe"
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <FormControlLabel
              control={<AppCheckbox checked={value} onChange={onChange} inputRef={ref} />}
              label="Remember me"
            />
          )}
        />
        <Link component={RouterLink} to={ROUTES.FORGOT_PASSWORD} variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
          Forgot password?
        </Link>
      </Box>

      <AppButton
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        loading={isPending}
        sx={{ mb: 3 }}
      >
        Sign In
      </AppButton>

      <Box sx={{ textAlign: 'center' }}>
        <Link component={RouterLink} to={ROUTES.REGISTER} variant="body2" color="text.secondary">
          Don&apos;t have an account? <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>Sign up</Box>
        </Link>
      </Box>
    </Box>
  );
};
