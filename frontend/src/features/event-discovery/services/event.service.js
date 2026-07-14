import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';

/**
 * Event Discovery Service
 * Interfaces with the backend API for public event discovery.
 */

export const eventService = {
  /**
   * Get paginated and filtered events
   * @param {Object} params - Query params (page, limit, search, genre, language, sort)
   */
  getEvents: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVERY.EVENTS, { params });
    return response.data;
  },

  /**
   * Get featured events for the landing page
   */
  getFeaturedEvents: async () => {
    const response = await apiClient.get(ENDPOINTS.DISCOVERY.FEATURED_EVENTS);
    return response.data;
  },

  /**
   * Get detailed information for a single event
   * @param {string} id - Event ID
   */
  getEventDetails: async (id) => {
    const response = await apiClient.get(ENDPOINTS.DISCOVERY.EVENT_DETAILS(id));
    return response.data;
  },
};
