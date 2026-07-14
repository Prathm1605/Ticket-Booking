export const mapPaymentResponse = (apiResponse) => {
  if (!apiResponse) return null;

  return {
    paymentId: apiResponse.id || apiResponse.paymentId,
    status: apiResponse.status,
    amount: apiResponse.amount,
    currency: apiResponse.currency || 'USD',
    paymentUrl: apiResponse.paymentUrl || null,
  };
};
