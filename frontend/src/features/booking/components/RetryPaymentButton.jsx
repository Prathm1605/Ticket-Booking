import React from 'react';
import { Button } from '@mui/material';
import { useCheckoutContext } from '../context/CheckoutContext';
import { CHECKOUT_STATE } from '../constants/booking.constants';

export const RetryPaymentButton = () => {
  const { updateState, isPending } = useCheckoutContext();

  const handleRetry = () => {
    if (isPending) return;
    updateState(CHECKOUT_STATE.PAYMENT_PENDING);
  };

  return (
    <Button 
      variant="contained" 
      color="primary" 
      onClick={handleRetry}
      disabled={isPending}
      size="large"
    >
      Retry Payment
    </Button>
  );
};
