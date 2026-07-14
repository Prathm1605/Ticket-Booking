import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { useCheckoutGuard } from '../hooks/useCheckoutGuard';
import { BookingTimeline } from '../components/BookingTimeline';
import { PaymentProvider } from '../components/payment/PaymentProvider';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import { useCheckoutContext } from '../context/CheckoutContext';
import { AppPageLoader } from '../../../shared/components';

const PaymentPage = () => {
  const { isRecovering } = useCheckoutGuard([
    CHECKOUT_STATE.PAYMENT_PENDING, 
    CHECKOUT_STATE.PAYMENT_PROCESSING
  ]);

  const { bookingId } = useCheckoutContext();

  if (isRecovering || !bookingId) {
    return <AppPageLoader />;
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom align="center">
        Complete Payment
      </Typography>
      
      <BookingTimeline />

      <Box sx={{ mt: 4 }}>
        <PaymentProvider bookingId={bookingId} />
      </Box>
    </Container>
  );
};

export default PaymentPage;
