import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button } from '@mui/material';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import { useNavigate } from 'react-router-dom';

export const EmptySeatMapStates = ({ type, onRetry }) => {
  const navigate = useNavigate();

  if (type === 'ERROR') {
    return (
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <ErrorOutlinedIcon sx={{ fontSize: 64, color: 'error.main', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Failed to load seat layout
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We encountered a network error while fetching the seats for this show.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => navigate(-1)}>Go Back</Button>
          <Button variant="contained" onClick={onRetry}>Try Again</Button>
        </Box>
      </Box>
    );
  }

  if (type === 'SOLD_OUT') {
    return (
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <EventSeatIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Show is Sold Out
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Unfortunately, there are no available seats remaining for this show.
        </Typography>
        <Button variant="contained" onClick={() => navigate(-1)}>Choose Another Show</Button>
      </Box>
    );
  }

  // Default: Missing Layout
  return (
    <Box sx={{ py: 10, textAlign: 'center' }}>
      <EventSeatIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Seat layout unavailable
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        The venue has not provided a seat map for this show.
      </Typography>
      <Button variant="contained" onClick={() => navigate(-1)}>Go Back</Button>
    </Box>
  );
};

EmptySeatMapStates.propTypes = {
  type: PropTypes.oneOf(['ERROR', 'SOLD_OUT', 'MISSING_LAYOUT']).isRequired,
  onRetry: PropTypes.func,
};
