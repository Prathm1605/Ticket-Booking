/**
 * Maps backend show DTOs to stable frontend models.
 */

export const mapShowItem = (apiShow) => {
  if (!apiShow) return null;

  return {
    id: apiShow._id || apiShow.id,
    eventId: apiShow.event?._id || apiShow.event,
    startTime: apiShow.startTime,
    endTime: apiShow.endTime,
    format: apiShow.format || 'Standard',
    language: apiShow.language || 'Default',
    // Venue Info
    venueId: apiShow.venue?._id || apiShow.venue,
    venueName: apiShow.venue?.name || 'Unknown Venue',
    venueCity: apiShow.venue?.location?.city || '',
    venueAddress: apiShow.venue?.location?.address || '',
    // Hall Info
    hallId: apiShow.hall?._id || apiShow.hall,
    hallName: apiShow.hall?.name || 'Main Hall',
    // Seat Info
    totalSeats: apiShow.totalSeats || 0,
    availableSeats: apiShow.availableSeats || 0,
    // Pricing
    pricingCategories: apiShow.pricingCategories || [],
    startingPrice: apiShow.pricingCategories?.[0]?.price || 0,
  };
};

export const mapShowsList = (apiShowsArray) => {
  if (!Array.isArray(apiShowsArray)) return [];
  return apiShowsArray.map(mapShowItem);
};
