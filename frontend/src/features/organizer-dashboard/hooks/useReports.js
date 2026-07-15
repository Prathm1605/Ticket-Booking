import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboard.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';

export const useRevenueReport = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.REVENUE_REPORT, params],
    queryFn: () => dashboardService.getRevenueReport(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

export const useBookingReport = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKING_REPORT, params],
    queryFn: () => dashboardService.getBookingReport(params),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};
