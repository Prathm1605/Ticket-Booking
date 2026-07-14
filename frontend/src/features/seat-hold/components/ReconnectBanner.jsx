import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import WifiOffIcon from '@mui/icons-material/WifiOff';
import { useSocketConnection } from '../hooks/useSocketConnection';

export const ReconnectBanner = ({ showId }) => {
  const { isConnected } = useSocketConnection(showId);

  if (isConnected) return null;

  return (
    <Box 
      sx={{ 
        bgcolor: 'warning.main', 
        color: 'warning.contrastText',
        py: 1, 
        px: 2, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        gap: 1,
        position: 'sticky',
        top: 0,
        zIndex: 1100
      }}
    >
      <WifiOffIcon fontSize="small" />
      <Typography variant="body2" fontWeight={600}>
        Connection lost. Live seat updates paused. Reconnecting...
      </Typography>
    </Box>
  );
};

ReconnectBanner.propTypes = {
  showId: PropTypes.string,
};
