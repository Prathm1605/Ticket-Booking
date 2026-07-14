import { useQuery } from '@tanstack/react-query';
import { eventService } from '../services/event.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { mapEventDetails } from '../mappers/event.mapper';

export const useEventDetails = (id) => {
  return useQuery({
    queryKey: QUERY_KEYS.DISCOVERY.EVENT_DETAILS(id),
    queryFn: async () => {
      if (!id) return null;
      const response = await eventService.getEventDetails(id);
      return mapEventDetails(response.data?.event);
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
