import { useQuery, useMutation } from '@tanstack/react-query';
import { ticketService } from '../services/ticket.service';
import { calendarService } from '../services/calendar.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useTickets = (filters) => {
  return useQuery({
    queryKey: QUERY_KEYS.TICKETS.LIST(filters),
    queryFn: () => ticketService.getMyTickets(filters),
    keepPreviousData: true,
  });
};

export const useTicket = (bookingId) => {
  return useQuery({
    queryKey: QUERY_KEYS.TICKETS.DETAILS(bookingId),
    queryFn: () => ticketService.getTicketDetails(bookingId),
    enabled: !!bookingId,
    // Tickets update infrequently, but we want fresh data on mount (e.g. from checkout)
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useGoogleCalendar = (bookingId) => {
  return useQuery({
    queryKey: QUERY_KEYS.CALENDAR.GOOGLE(bookingId),
    queryFn: () => calendarService.getGoogleCalendarLink(bookingId),
    enabled: !!bookingId,
    staleTime: Infinity, // The link doesn't really change unless event changes
  });
};

export const useICSDownload = () => {
  return useMutation({
    mutationFn: (bookingId) => calendarService.downloadICS(bookingId),
  });
};
