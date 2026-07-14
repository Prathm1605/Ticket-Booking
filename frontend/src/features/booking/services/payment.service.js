import apiClient from '../../../shared/lib/apiClient';
import { ENDPOINTS } from '../../../shared/api/endpoints';
import { mapPaymentResponse } from '../mappers/payment.mapper';

export const paymentService = {
  initiatePayment: async (payload) => {
    const response = await apiClient.post(ENDPOINTS.PAYMENTS.INITIATE, payload);
    return mapPaymentResponse(response.data?.data || response.data);
  },

  // In a real app, the webhook is hit by the payment provider, but for mock purposes we might hit it directly
  mockWebhook: async (payload) => {
    const response = await apiClient.post(ENDPOINTS.PAYMENTS.WEBHOOK, payload);
    return response.data;
  }
};
