import React, { useMemo } from 'react';
import { Box, Paper, Typography, Divider, CircularProgress, Button } from '@mui/material';
import { useHoldContext } from '../../seat-hold/context/HoldContext';
import { useCheckoutContext } from '../context/CheckoutContext';
import { useCreateBooking } from '../hooks/useBooking';
import { PriceBreakdown } from './PriceBreakdown';
import { calculateSubtotal, groupSeatsByCategory } from '../../show-discovery/utils/pricing.utils';
import { formatCurrency } from '../../../shared/utils/formatters';
import { CHECKOUT_STATE } from '../constants/booking.constants';
import toast from 'react-hot-toast';
import { HoldTimer } from '../../seat-hold/components/HoldTimer';

export const BookingSummary = () => {
  const { activeHold } = useHoldContext();
  const { updateState, updateBookingId, isPending } = useCheckoutContext();
  const { mutateAsync: createBooking } = useCreateBooking();

  const { subtotal, groupedSeats } = useMemo(() => {
    const seats = activeHold?.heldSeats || [];
    return {
      subtotal: calculateSubtotal(seats),
      groupedSeats: groupSeatsByCategory(seats),
    };
  }, [activeHold?.heldSeats]);

  const handleConfirmBooking = async () => {
    if (isPending || !activeHold) return;
    
    updateState(CHECKOUT_STATE.CREATING_BOOKING);
    
    try {
      const response = await createBooking({ holdId: activeHold.holdId });
      updateBookingId(response.bookingId);
      updateState(CHECKOUT_STATE.PAYMENT_PENDING);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create booking.');
      updateState(CHECKOUT_STATE.REVIEW);
    }
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Booking Summary</Typography>
        <HoldTimer />
      </Box>

      <Divider sx={{ mb: 2 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>Selected Seats</Typography>
        {Object.entries(groupedSeats).map(([category, items]) => (
          <Box key={category} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">
              {items.count}x {category} ({items.seats.map(s => s.seatRow + s.seatNumber).join(', ')})
            </Typography>
            <Typography variant="body2">{formatCurrency(items.total)}</Typography>
          </Box>
        ))}
      </Box>

      <Divider sx={{ mb: 2 }} />

      <PriceBreakdown subtotal={subtotal} />

      <Button
        variant="contained"
        color="primary"
        fullWidth
        size="large"
        sx={{ mt: 3, py: 1.5, fontWeight: 700 }}
        onClick={handleConfirmBooking}
        disabled={isPending || !activeHold}
      >
        {isPending ? <CircularProgress size={24} color="inherit" /> : 'Confirm Booking'}
      </Button>
    </Paper>
  );
};
