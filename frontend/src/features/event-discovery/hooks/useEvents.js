import { useQuery } from '@tanstack/react-query';
import { eventService } from '../services/event.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { mapEventCard } from '../mappers/event.mapper';

export const useEvents = (filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DISCOVERY.EVENTS, filters],
    queryFn: async () => {
      const response = await eventService.getEvents(filters);
      return {
        ...response,
        data: {
          ...response.data,
          events: (response.data?.events || []).map(mapEventCard),
        }
      };
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    keepPreviousData: true, // Smooth pagination/filtering transitions
  });
};
