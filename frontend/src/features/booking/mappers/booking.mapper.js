export const mapBookingResponse = (apiResponse) => {
  if (!apiResponse) return null;

  return {
    bookingId: apiResponse.id || apiResponse.bookingId,
    status: apiResponse.status,
    amount: apiResponse.amount,
    paymentStatus: apiResponse.paymentStatus,
    expiresAt: apiResponse.expiresAt,
    seats: apiResponse.seats || [],
    show: apiResponse.show || null,
    event: apiResponse.event || null,
  };
};
