import React, { useEffect } from 'react';
import { Container, Box } from '@mui/material';
import { useCheckoutGuard } from '../hooks/useCheckoutGuard';
import { BookingTimeline } from '../components/BookingTimeline';
import { ConfirmationCard } from '../components/ConfirmationCard';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import { useCheckoutContext } from '../context/CheckoutContext';
import { useBookingConfirmation } from '../hooks/useBooking';
import { AppPageLoader, AppEmptyState } from '../../../shared/components';

const BookingConfirmationPage = () => {
  const { isRecovering } = useCheckoutGuard([CHECKOUT_STATE.BOOKING_CONFIRMED]);
  const { bookingId, clearCheckoutSession } = useCheckoutContext();
  
  const { data: booking, isLoading, isError } = useBookingConfirmation(bookingId);

  // Clear session strictly on unmount to clean up the flow
  useEffect(() => {
    return () => {
      clearCheckoutSession();
    };
  }, [clearCheckoutSession]);

  if (isRecovering || isLoading) {
    return <AppPageLoader />;
  }

  if (isError || !booking) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <AppEmptyState 
          title="Booking Details Unavailable"
          description="We couldn't retrieve your booking details right now, but your payment was successful. Please check your email."
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <BookingTimeline />
      <Box sx={{ mt: 4 }}>
        <ConfirmationCard booking={booking} />
      </Box>
    </Container>
  );
};

export default BookingConfirmationPage;
