import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { seatHoldService } from '../services/seatHold.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useCreateHold = () => {
  return useMutation({
    mutationFn: (payload) => seatHoldService.createHold(payload),
  });
};

export const useReleaseHold = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (holdId) => seatHoldService.releaseHold(holdId),
    onSuccess: () => {
      // Invalidate active hold cache
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BOOKINGS.HOLD });
    }
  });
};

export const useActiveHold = () => {
  return useQuery({
    queryKey: QUERY_KEYS.BOOKINGS.HOLD,
    queryFn: () => seatHoldService.getActiveHold(),
    retry: false, // Don't retry if it fails (likely means no active hold)
    refetchOnWindowFocus: false, // Prevent unwanted refetches restoring expired holds
    staleTime: Infinity, // The server expires it, we manage locally
  });
};
