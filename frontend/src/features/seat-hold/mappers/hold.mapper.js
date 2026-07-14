/**
 * Maps backend hold DTOs to stable frontend models.
 */
export const mapHoldResponse = (apiResponse) => {
  if (!apiResponse) return null;

  return {
    holdId: apiResponse.holdId || apiResponse.id,
    showId: apiResponse.showId || apiResponse.show,
    expiresAt: apiResponse.expiresAt,
    heldSeats: apiResponse.heldSeats || [], 
    failedSeats: apiResponse.failedSeats || [],
    status: apiResponse.status || 'ACTIVE',
  };
};
