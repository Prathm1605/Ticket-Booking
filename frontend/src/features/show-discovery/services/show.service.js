import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';

export const showService = {
  /**
   * Get shows for a specific event
   * @param {string} eventId 
   * @param {Object} params - Query params (e.g., date)
   */
  getShowsByEvent: async (eventId, params = {}) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVERY.SHOWS_BY_EVENT(eventId), { params });
    return response.data;
  },

  /**
   * Get seat layout and statuses for a specific show
   * @param {string} showId 
   */
  getShowSeats: async (showId) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVERY.SHOW_SEATS(showId));
    return response.data;
  },
};
