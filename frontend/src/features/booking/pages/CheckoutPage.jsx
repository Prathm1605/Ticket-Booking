import React from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import { useCheckoutGuard } from '../hooks/useCheckoutGuard';
import { BookingTimeline } from '../components/BookingTimeline';
import { BookingSummary } from '../components/BookingSummary';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import { AppPageLoader } from '../../../shared/components';

const CheckoutPage = () => {
  const { isRecovering } = useCheckoutGuard([
    CHECKOUT_STATE.REVIEW, 
    CHECKOUT_STATE.CREATING_BOOKING
  ]);

  if (isRecovering) {
    return <AppPageLoader />;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom>
        Checkout
      </Typography>
      
      <BookingTimeline />

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Box sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Review Selection</Typography>
            <Typography variant="body2" color="text.secondary">
              Please review your tickets and proceed to secure your booking. Once confirmed, you will be redirected to complete your payment.
            </Typography>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <BookingSummary />
        </Grid>
      </Grid>
    </Container>
  );
};

export default CheckoutPage;
