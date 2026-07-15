import { useQuery } from '@tanstack/react-query';
import { adminDashboardService } from '../services/dashboard.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { DASHBOARD_CONSTANTS } from '../constants/dashboard.constants';

export const useAdminDashboard = (options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.ADMIN_DASHBOARD],
    queryFn: () => adminDashboardService.getAdminDashboard(),
    staleTime: DASHBOARD_CONSTANTS.STALE_TIME,
    ...options,
  });
};

export const useRevenueReport = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.REVENUE_REPORT, params],
    queryFn: () => adminDashboardService.getRevenueReport(params),
    staleTime: DASHBOARD_CONSTANTS.STALE_TIME,
    ...options,
  });
};

export const useBookingReport = (params = {}, options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.BOOKING_REPORT, params],
    queryFn: () => adminDashboardService.getBookingReport(params),
    staleTime: DASHBOARD_CONSTANTS.STALE_TIME,
    ...options,
  });
};
