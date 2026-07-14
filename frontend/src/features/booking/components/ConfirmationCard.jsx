import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Paper, Divider, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../../shared/utils/formatters';

export const ConfirmationCard = ({ booking }) => {
  const navigate = useNavigate();

  if (!booking) return null;

  return (
    <Paper sx={{ p: 4, borderRadius: 2, textAlign: 'center' }}>
      <CheckCircleIcon color="success" sx={{ fontSize: 64, mb: 2 }} />
      <Typography variant="h4" gutterBottom fontWeight={800}>
        Booking Confirmed!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Your payment was successful and your seats are secured.
      </Typography>

      <Box sx={{ bgcolor: 'background.default', p: 3, borderRadius: 2, textAlign: 'left', mb: 4 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>Booking Reference</Typography>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>{booking.bookingId}</Typography>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="text.secondary">Amount Paid</Typography>
          <Typography variant="body2" fontWeight={700}>{formatCurrency(booking.amount)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">Seats Booked</Typography>
          <Typography variant="body2" fontWeight={700}>{booking.seats?.length || 0}</Typography>
        </Box>
      </Box>

      {/* Since Module 12 handles tickets, we just route to home or discovery for now */}
      <Button 
        variant="contained" 
        color="primary" 
        size="large"
        onClick={() => navigate('/events')}
      >
        Explore More Events
      </Button>
    </Paper>
  );
};

ConfirmationCard.propTypes = {
  booking: PropTypes.shape({
    bookingId: PropTypes.string.isRequired,
    amount: PropTypes.number.isRequired,
    seats: PropTypes.array,
  }).isRequired,
};
