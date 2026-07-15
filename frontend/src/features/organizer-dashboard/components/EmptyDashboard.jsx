import React from 'react';
import { Box } from '@mui/material';
import { AppEmptyState, AppButton } from '../../../shared/components';
import { ROUTES } from '../../../shared/constants/routes';
import { useNavigate } from 'react-router-dom';

export const EmptyDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 8 }}>
      <AppEmptyState
        title="Welcome to your Organizer Dashboard!"
        description="You haven't created any events yet. Get started by creating your first event to see insights, revenue, and bookings here."
        icon={
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: 64, height: 64, color: 'inherit' }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
        }
        action={
          <AppButton variant="contained" onClick={() => navigate(ROUTES.ORGANIZER.EVENTS)}>
            Create First Event
          </AppButton>
        }
      />
    </Box>
  );
};
