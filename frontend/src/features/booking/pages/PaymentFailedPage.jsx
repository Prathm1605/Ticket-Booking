import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import ErrorIcon from '@mui/icons-material/Error';
import { useCheckoutGuard } from '../hooks/useCheckoutGuard';
import { BookingTimeline } from '../components/BookingTimeline';
import { RetryPaymentButton } from '../components/RetryPaymentButton';
import { CHECKOUT_STATE } from '../constants/booking.constants';

const PaymentFailedPage = () => {
  const { isRecovering } = useCheckoutGuard([CHECKOUT_STATE.PAYMENT_FAILED]);

  if (isRecovering) return null;

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <BookingTimeline />
      
      <Paper sx={{ p: 4, mt: 4, textAlign: 'center', borderRadius: 2 }}>
        <ErrorIcon color="error" sx={{ fontSize: 64, mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Payment Failed
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          We could not process your payment at this time. Your seats are still held. 
          Please try again before the timer expires.
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <RetryPaymentButton />
        </Box>
      </Paper>
    </Container>
  );
};

export default PaymentFailedPage;
