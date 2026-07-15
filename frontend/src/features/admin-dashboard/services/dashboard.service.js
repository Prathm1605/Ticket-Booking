import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapAdminDashboard, mapRevenueReport, mapBookingReport } from '../mappers/dashboard.mapper';

class DashboardService {
  async getAdminDashboard() {
    const response = await apiClient.get(ENDPOINTS.ADMIN_DASHBOARD.OVERVIEW);
    return mapAdminDashboard(response.data);
  }

  async getRevenueReport(params = {}) {
    const response = await apiClient.get(ENDPOINTS.ADMIN_DASHBOARD.REVENUE_REPORT, { params });
    return mapRevenueReport(response.data);
  }

  async getBookingReport(params = {}) {
    const response = await apiClient.get(ENDPOINTS.ADMIN_DASHBOARD.BOOKING_REPORT, { params });
    return mapBookingReport(response.data);
  }
}

export const adminDashboardService = new DashboardService();
