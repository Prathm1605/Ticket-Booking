import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box } from '@mui/material';
import { AppTextField, AppButton } from '../../../shared/components';
import { verifyEmailSchema } from '../schemas/verifyEmail.schema';
import { useResendVerification } from '../hooks/useResendVerification';
import { VERIFICATION_COOLDOWN } from '../constants/customer.constants';

const COOLDOWN_KEY = 'verification_cooldown_end';

export const ResendVerificationForm = ({ initialEmail = '' }) => {
  const [cooldown, setCooldown] = useState(0);

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: {
      email: initialEmail,
    },
  });

  const { mutate: resend, isPending } = useResendVerification({
    onSuccess: () => {
      startCooldown();
    },
  });

  useEffect(() => {
    const end = parseInt(localStorage.getItem(COOLDOWN_KEY) || '0', 10);
    const now = Date.now();
    if (end > now) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCooldown(Math.ceil((end - now) / 1000));
    }
  }, []);

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((c) => {
          if (c <= 1) {
            localStorage.removeItem(COOLDOWN_KEY);
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  const startCooldown = () => {
    const end = Date.now() + VERIFICATION_COOLDOWN * 1000;
    localStorage.setItem(COOLDOWN_KEY, end.toString());
    setCooldown(VERIFICATION_COOLDOWN);
  };

  const onSubmit = (data) => {
    if (cooldown > 0) return;
    resend(data.email);
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%', mt: 2 }}>
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <AppTextField
            {...field}
            label="Email Address"
            autoComplete="email"
            fullWidth
            error={!!error}
            helperText={error?.message}
            sx={{ mb: 3 }}
            disabled={cooldown > 0 || isPending}
          />
        )}
      />

      <AppButton
        type="submit"
        fullWidth
        variant="contained"
        loading={isPending}
        disabled={cooldown > 0}
      >
        {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend Verification Email'}
      </AppButton>
    </Box>
  );
};

ResendVerificationForm.propTypes = {
  initialEmail: PropTypes.string,
};