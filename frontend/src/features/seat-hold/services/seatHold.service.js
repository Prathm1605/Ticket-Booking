import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapHoldResponse } from '../mappers/hold.mapper';

export const seatHoldService = {
  /**
   * Request a seat hold
   * @param {Object} payload { showId, seatIds }
   */
  createHold: async (payload) => {
    const response = await apiClient.post(ENDPOINTS.BOOKINGS.HOLD, payload);
    return mapHoldResponse(response.data?.data || response.data);
  },

  /**
   * Release an active hold
   * @param {string} holdId 
   */
  releaseHold: async (holdId) => {
    // Some APIs might take it in the body or URL
    const response = await apiClient.delete(ENDPOINTS.BOOKINGS.HOLD, {
      data: { holdId }
    });
    return response.data;
  },

  /**
   * Get active hold (for recovery)
   */
  getActiveHold: async () => {
    const response = await apiClient.get(ENDPOINTS.BOOKINGS.HOLD);
    return mapHoldResponse(response.data?.data || response.data);
  }
};
