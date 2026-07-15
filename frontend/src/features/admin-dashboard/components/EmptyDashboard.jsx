import React from 'react';
import { Box } from '@mui/material';
import { AppEmptyState, AppButton } from '../../../shared/components';

export const EmptyDashboard = () => {
  return (
    <Box sx={{ mt: 8 }}>
      <AppEmptyState
        title="Welcome to the Admin Portal"
        description="Your dashboard is currently empty. As users register and events are created, platform metrics will appear here."
        icon="dashboard"
        action={
          <AppButton variant="contained" onClick={() => window.location.reload()}>
            Refresh Dashboard
          </AppButton>
        }
      />
    </Box>
  );
};
