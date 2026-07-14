import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapTicketListItem, mapTicketDetails } from '../mappers/ticket.mapper';

export const ticketService = {
  getMyTickets: async (filters) => {
    const response = await apiClient.get(ENDPOINTS.TICKETS.LIST, { params: filters });
    const data = response.data?.data || response.data;
    
    return {
      items: (data.tickets || []).map(mapTicketListItem),
      total: data.total || 0,
      page: data.page || 1,
      limit: data.limit || 10,
    };
  },

  getTicketDetails: async (bookingId) => {
    const response = await apiClient.get(ENDPOINTS.TICKETS.DETAILS(bookingId));
    const data = response.data?.data || response.data;
    return mapTicketDetails(data.ticket || data);
  }
};
