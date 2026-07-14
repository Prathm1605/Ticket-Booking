import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapBookingResponse } from '../mappers/booking.mapper';

export const bookingService = {
  createBooking: async (payload) => {
    const response = await apiClient.post(ENDPOINTS.BOOKINGS.CREATE, payload);
    return mapBookingResponse(response.data?.data || response.data);
  },

  getBookingDetails: async (bookingId) => {
    const response = await apiClient.get(ENDPOINTS.BOOKINGS.DETAILS(bookingId));
    return mapBookingResponse(response.data?.data || response.data);
  }
};
