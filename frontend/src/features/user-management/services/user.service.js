import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { unwrapResponse, buildQueryString } from '../../../shared/api/api.utils';

class UserManagementService {
  async getUsers(params) {
    const queryString = buildQueryString(params);
    const response = await apiClient.get(`${ENDPOINTS.ADMIN_USERS.LIST}${queryString}`);
    return unwrapResponse(response);
  }

  async getUserById(id) {
    const response = await apiClient.get(ENDPOINTS.ADMIN_USERS.DETAILS(id));
    return unwrapResponse(response);
  }

  async updateUserStatus({ id, isActive }) {
    const response = await apiClient.patch(ENDPOINTS.ADMIN_USERS.STATUS(id), { isActive });
    return unwrapResponse(response);
  }

  async deleteUser(id) {
    const response = await apiClient.delete(ENDPOINTS.ADMIN_USERS.DELETE(id));
    return unwrapResponse(response);
  }
}

export const userManagementService = new UserManagementService();
