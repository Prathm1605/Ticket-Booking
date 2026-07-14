import { useQuery } from '@tanstack/react-query';
import { showService } from '../services/show.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { mapShowsList } from '../mappers/show.mapper';

export const useShows = (eventId, filters = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DISCOVERY.SHOWS_BY_EVENT(eventId), filters],
    queryFn: async () => {
      if (!eventId) return [];
      const response = await showService.getShowsByEvent(eventId, filters);
      return mapShowsList(response.data?.shows || []);
    },
    enabled: !!eventId,
    staleTime: 2 * 60 * 1000, // 2 mins
  });
};
