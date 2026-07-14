import { useQuery } from '@tanstack/react-query';
import { eventService } from '../services/event.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { mapFeaturedEvent } from '../mappers/event.mapper';

export const useFeaturedEvents = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.DISCOVERY.FEATURED],
    queryFn: async () => {
      const response = await eventService.getFeaturedEvents();
      return (response.data?.events || []).map(mapFeaturedEvent);
    },
    staleTime: 10 * 60 * 1000, // 10 minutes (featured events change rarely)
  });
};
