import React from 'react';
import PropTypes from 'prop-types';
import { Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCreateHold } from '../hooks/useSeatHold';
import { useHoldContext } from '../context/HoldContext';
import { useSeatSelection } from '../../show-discovery/hooks/useSeatSelection';
import toast from 'react-hot-toast';

export const ContinueCheckout = ({ showId, disabled }) => {
  const navigate = useNavigate();
  const { selectedSeats } = useSeatSelection();
  const { initHold } = useHoldContext();
  const { mutateAsync: createHold, isPending } = useCreateHold();

  const handleContinue = async () => {
    if (selectedSeats.length === 0) return;

    try {
      const seatIds = selectedSeats.map(s => s.id);
      
      const response = await createHold({ showId, seatIds });
      
      // Partial failure check (if we asked for 5 seats but only got 3)
      if (response.failedSeats && response.failedSeats.length > 0) {
        toast.error(`${response.failedSeats.length} seats could not be held.`);
        // Note: the backend would still hold the successful ones. 
        // We initialize the hold anyway, but let the user know.
      }

      // Initialize the context with the new hold
      initHold(response);

      // Navigate to Module 11 (Booking Checkout)
      navigate('/checkout');
      toast.success('Seats held successfully! Redirecting to checkout...');
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to hold seats. They may have been taken.');
    }
  };

  return (
    <Button 
      variant="contained" 
      color="primary" 
      size="large" 
      disabled={disabled || isPending}
      onClick={handleContinue}
      sx={{ minWidth: 200, py: 1.5, fontWeight: 700 }}
    >
      {isPending ? <CircularProgress size={24} color="inherit" /> : 'Continue'}
    </Button>
  );
};

ContinueCheckout.propTypes = {
  showId: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
};
