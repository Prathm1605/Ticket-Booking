import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { unwrapResponse, buildQueryString } from '../../../shared/api/api.utils';

class OrganizerManagementService {
  async getOrganizers(params) {
    const queryString = buildQueryString(params);
    const response = await apiClient.get(`${ENDPOINTS.ADMIN_ORGANIZERS.LIST}${queryString}`);
    return unwrapResponse(response);
  }

  async getOrganizerById(id) {
    const response = await apiClient.get(ENDPOINTS.ADMIN_ORGANIZERS.DETAILS(id));
    return unwrapResponse(response);
  }

  async updateOrganizerStatus({ id, isActive }) {
    const response = await apiClient.patch(ENDPOINTS.ADMIN_ORGANIZERS.STATUS(id), { isActive });
    return unwrapResponse(response);
  }

  async deleteOrganizer(id) {
    const response = await apiClient.delete(ENDPOINTS.ADMIN_ORGANIZERS.DELETE(id));
    return unwrapResponse(response);
  }
}

export const organizerManagementService = new OrganizerManagementService();
