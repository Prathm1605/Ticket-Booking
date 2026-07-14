import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { unwrapResponse } from '../../../shared/api/api.utils';

/**
 * Authentication Service
 * Handles all backend communication for authentication.
 */
class AuthService {
  async login(credentials) {
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGIN, credentials);
    return unwrapResponse(response);
  }

  async forgotPassword(email) {
    const response = await apiClient.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
    return unwrapResponse(response);
  }

  async resetPassword(data) {
    const response = await apiClient.post(ENDPOINTS.AUTH.RESET_PASSWORD, data);
    return unwrapResponse(response);
  }

  async logout() {
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    return unwrapResponse(response);
  }

  async getCurrentUser() {
    const response = await apiClient.get(ENDPOINTS.AUTH.ME);
    return unwrapResponse(response);
  }
}

export const authService = new AuthService();
