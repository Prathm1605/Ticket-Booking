import React, { useEffect } from 'react';
import { Container, Typography, Box, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCheckoutGuard } from '../hooks/useCheckoutGuard';
import { BookingTimeline } from '../components/BookingTimeline';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import { useCheckoutContext } from '../context/CheckoutContext';

const PaymentSuccessPage = () => {
  const { isRecovering } = useCheckoutGuard([CHECKOUT_STATE.PAYMENT_SUCCESS]);
  const { updateState } = useCheckoutContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (isRecovering) return;
    // Transition to confirmation automatically
    const timer = setTimeout(() => {
      updateState(CHECKOUT_STATE.BOOKING_CONFIRMED);
      navigate('/checkout/confirmation', { replace: true });
    }, 2000);

    return () => clearTimeout(timer);
  }, [isRecovering, updateState, navigate]);

  return (
    <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
      <BookingTimeline />
      <Box sx={{ mt: 8 }}>
        <CircularProgress size={64} color="success" sx={{ mb: 4 }} />
        <Typography variant="h5" fontWeight={700}>
          Payment Successful!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Securing your booking details...
        </Typography>
      </Box>
    </Container>
  );
};

export default PaymentSuccessPage;
