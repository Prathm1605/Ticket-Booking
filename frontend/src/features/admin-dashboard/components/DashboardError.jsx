import React from 'react';
import { Box } from '@mui/material';
import { AppErrorState, AppButton } from '../../../shared/components';

export const DashboardError = ({ error, onRetry }) => {
  return (
    <Box sx={{ mt: 8 }}>
      <AppErrorState
        title="Unable to load dashboard"
        message={error?.message || "We encountered an issue while fetching the platform metrics. Please try again."}
        action={
          <AppButton variant="contained" onClick={onRetry}>
            Try Again
          </AppButton>
        }
      />
    </Box>
  );
};
