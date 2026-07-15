import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { unwrapResponse } from '../../../shared/api/api.utils';

class CustomerService {
  async register(data) {
    // The backend expects password and confirmPassword based on our specs
    const response = await apiClient.post(ENDPOINTS.CUSTOMERS.REGISTER, data);
    return unwrapResponse(response);
  }

  async verifyEmail(token) {
    const response = await apiClient.post(ENDPOINTS.CUSTOMERS.VERIFY_EMAIL, null, {
      params: { token }
    });
    return unwrapResponse(response);
  }

  async resendVerification(email) {
    const response = await apiClient.post(ENDPOINTS.CUSTOMERS.RESEND_VERIFICATION, { email });
    return unwrapResponse(response);
  }

  async getProfile() {
    const response = await apiClient.get(ENDPOINTS.CUSTOMERS.PROFILE);
    return unwrapResponse(response);
  }

  async updateProfile(data) {
    const response = await apiClient.patch(ENDPOINTS.CUSTOMERS.PROFILE, data);
    return unwrapResponse(response);
  }

  async deleteProfile() {
    const response = await apiClient.delete(ENDPOINTS.CUSTOMERS.PROFILE);
    return unwrapResponse(response);
  }
}

export const customerService = new CustomerService();
