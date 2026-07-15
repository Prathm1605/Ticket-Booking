import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapDashboardOverview, mapRevenueReport, mapBookingReport } from '../mappers/dashboard.mapper';

class DashboardService {
  async getOrganizerDashboard() {
    const response = await apiClient.get(ENDPOINTS.ORGANIZER_DASHBOARD.OVERVIEW);
    return mapDashboardOverview(response.data);
  }

  async getRevenueReport(params = {}) {
    const response = await apiClient.get(ENDPOINTS.ORGANIZER_DASHBOARD.REVENUE_REPORT, { params });
    return mapRevenueReport(response.data);
  }

  async getBookingReport(params = {}) {
    const response = await apiClient.get(ENDPOINTS.ORGANIZER_DASHBOARD.BOOKING_REPORT, { params });
    return mapBookingReport(response.data);
  }
}

export const dashboardService = new DashboardService();
