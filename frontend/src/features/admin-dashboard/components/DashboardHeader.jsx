import React from 'react';
import { Box, Typography, IconButton, Tooltip } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useAuthStore } from '../../auth/store/useAuthStore';

export const DashboardHeader = ({ onRefresh, isFetching, lastRefreshed }) => {
  const user = useAuthStore((state) => state.user);

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
      <Box>
        <Typography variant="h4" fontWeight={700}>
          Welcome Administrator, {user?.firstName || 'Admin'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here is your platform overview for {new Date().toLocaleDateString()}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {lastRefreshed && (
          <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Last updated: {lastRefreshed.toLocaleTimeString()}
          </Typography>
        )}
        <Tooltip title="Refresh Dashboard">
          <span>
            <IconButton onClick={onRefresh} disabled={isFetching} color="primary">
              <RefreshIcon sx={{ animation: isFetching ? 'spin 1s linear infinite' : 'none' }} />
            </IconButton>
          </span>
        </Tooltip>
        
        <Tooltip title="Notifications (Coming Soon)">
          <IconButton color="default">
            <NotificationsIcon />
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Profile (Coming Soon)">
          <IconButton color="default">
            <AccountCircleIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </Box>
  );
};
