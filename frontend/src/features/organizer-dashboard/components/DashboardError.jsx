import React from 'react';
import { Box } from '@mui/material';
import { AppErrorState, AppButton } from '../../../shared/components';

export const DashboardError = ({ error, onRetry }) => {
  return (
    <Box sx={{ py: 8 }}>
      <AppErrorState
        title="Failed to load dashboard"
        description={error?.message || "There was a problem communicating with the server. Please check your connection and try again."}
        action={
          <AppButton variant="outlined" onClick={onRetry}>
            Try Again
          </AppButton>
        }
      />
    </Box>
  );
};
