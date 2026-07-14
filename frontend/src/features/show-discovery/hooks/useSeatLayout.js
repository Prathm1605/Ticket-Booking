import { useQuery } from '@tanstack/react-query';
import { showService } from '../services/show.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { mapSeatLayout } from '../mappers/seat.mapper';

export const useSeatLayout = (showId) => {
  return useQuery({
    queryKey: QUERY_KEYS.DISCOVERY.SHOW_SEATS(showId),
    queryFn: async () => {
      if (!showId) return null;
      const response = await showService.getShowSeats(showId);
      return mapSeatLayout(response.data);
    },
    enabled: !!showId,
    staleTime: 30 * 1000, // 30 seconds (seats change quickly)
  });
};
