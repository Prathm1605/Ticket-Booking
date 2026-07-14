import React from 'react';
import PropTypes from 'prop-types';
import { Box, Button, CircularProgress, Typography, Alert } from '@mui/material';
import { useCheckoutContext } from '../../context/CheckoutContext';
import { useVerifyPayment } from '../../hooks/useBooking';
import { CHECKOUT_STATE } from '../../constants/booking.constants';
import toast from 'react-hot-toast';

export const MockPayment = ({ paymentId }) => {
  const { updateState, isPending } = useCheckoutContext();
  const { mutateAsync: verifyPayment } = useVerifyPayment();

  const handleSimulatePayment = async (status) => {
    if (isPending) return;
    
    updateState(CHECKOUT_STATE.PAYMENT_PROCESSING);

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const response = await verifyPayment({ paymentId, status });
      
      if (response.success) {
        updateState(CHECKOUT_STATE.PAYMENT_SUCCESS);
      } else {
        updateState(CHECKOUT_STATE.PAYMENT_FAILED);
      }
    } catch (err) {
      toast.error('Payment simulation failed.');
      updateState(CHECKOUT_STATE.PAYMENT_FAILED);
    }
  };

  return (
    <Box sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
      <Typography variant="h6" gutterBottom>Mock Payment Gateway</Typography>
      <Alert severity="info" sx={{ mb: 3 }}>
        This is a mock interface. No real transaction will occur. Select an outcome below to simulate the payment webhook response.
      </Alert>
      
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          color="success" 
          fullWidth
          disabled={isPending}
          onClick={() => handleSimulatePayment('SUCCESS')}
        >
          {isPending ? <CircularProgress size={24} color="inherit" /> : 'Simulate Success'}
        </Button>
        <Button 
          variant="contained" 
          color="error" 
          fullWidth
          disabled={isPending}
          onClick={() => handleSimulatePayment('FAILED')}
        >
          {isPending ? <CircularProgress size={24} color="inherit" /> : 'Simulate Failure'}
        </Button>
      </Box>
    </Box>
  );
};

MockPayment.propTypes = {
  paymentId: PropTypes.string.isRequired,
  amount: PropTypes.number,
};
