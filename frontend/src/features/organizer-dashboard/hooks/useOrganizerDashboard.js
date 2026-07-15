import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboard.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useOrganizerDashboard = (options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.ORGANIZER_DASHBOARD],
    queryFn: () => dashboardService.getOrganizerDashboard(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};
