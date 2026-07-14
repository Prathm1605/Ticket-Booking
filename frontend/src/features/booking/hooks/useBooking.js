import { useMutation, useQuery } from '@tanstack/react-query';
import { bookingService } from '../services/booking.service';
import { paymentService } from '../services/payment.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: (payload) => bookingService.createBooking(payload),
  });
};

export const useInitiatePayment = () => {
  return useMutation({
    mutationFn: (payload) => paymentService.initiatePayment(payload),
  });
};

export const useVerifyPayment = () => {
  return useMutation({
    mutationFn: (payload) => paymentService.mockWebhook(payload),
  });
};

export const useBookingConfirmation = (bookingId) => {
  return useQuery({
    queryKey: QUERY_KEYS.BOOKINGS.DETAILS(bookingId),
    queryFn: () => bookingService.getBookingDetails(bookingId),
    enabled: !!bookingId,
    staleTime: Infinity, // Once confirmed, it shouldn't change much during checkout
  });
};
