import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';

export const calendarService = {
  getGoogleCalendarLink: async (bookingId) => {
    const response = await apiClient.get(ENDPOINTS.CALENDAR.GOOGLE(bookingId));
    return response.data?.data?.url || response.data?.url;
  },

  downloadICS: async (bookingId) => {
    const response = await apiClient.get(ENDPOINTS.CALENDAR.ICS(bookingId), {
      responseType: 'blob', // Important for file download
    });
    
    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ticket-${bookingId}.ics`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
  }
};
