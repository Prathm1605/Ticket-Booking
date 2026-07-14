import React from 'react';
import { Box, Typography } from '@mui/material';
import TimerIcon from '@mui/icons-material/Timer';
import { useHoldContext } from '../context/HoldContext';
import { useHoldTimer } from '../hooks/useHoldTimer';
import { formatRemainingTime, isExpiringSoon } from '../utils/timer.utils';

export const HoldTimer = () => {
  const { activeHold, clearHoldLocally } = useHoldContext();
  
  const remainingTime = useHoldTimer(activeHold?.expiresAt, clearHoldLocally);
  
  if (!activeHold) return null;

  const soon = isExpiringSoon(remainingTime);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1,
        color: soon ? 'error.main' : 'text.primary',
        bgcolor: soon ? 'error.lighter' : 'background.paper',
        px: 2,
        py: 1,
        borderRadius: 2,
        boxShadow: 1,
        animation: soon ? 'pulse 2s infinite' : 'none',
        '@keyframes pulse': {
          '0%': { opacity: 1 },
          '50%': { opacity: 0.6 },
          '100%': { opacity: 1 },
        }
      }}
    >
      <TimerIcon fontSize="small" color={soon ? 'error' : 'action'} />
      <Typography variant="body2" fontWeight={700}>
        {formatRemainingTime(remainingTime)}
      </Typography>
    </Box>
  );
};
