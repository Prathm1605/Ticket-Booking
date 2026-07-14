/**
 * Event Mappers
 * Maps backend event DTOs to stable frontend models.
 */

export const mapEventCard = (apiEvent) => {
  if (!apiEvent) return null;

  return {
    id: apiEvent._id || apiEvent.id,
    title: apiEvent.title,
    posterUrl: apiEvent.posterUrl,
    genre: apiEvent.genre,
    language: apiEvent.language,
    certificate: apiEvent.certificate,
    durationMinutes: apiEvent.durationMinutes,
    startingPrice: apiEvent.startingPrice || apiEvent.basePrice || 0,
    // Add any summary or short description logic here if needed
    shortDescription: apiEvent.description?.substring(0, 100) + '...' || '',
  };
};

export const mapFeaturedEvent = (apiEvent) => {
  if (!apiEvent) return null;
  // A featured event might have different requirements (e.g. hero banner image)
  return {
    ...mapEventCard(apiEvent),
    heroImageUrl: apiEvent.heroImageUrl || apiEvent.posterUrl, // Fallback to poster if hero is missing
    featuredText: apiEvent.featuredText || apiEvent.description?.substring(0, 150) + '...' || '',
  };
};

export const mapEventDetails = (apiEvent) => {
  if (!apiEvent) return null;

  return {
    ...mapEventCard(apiEvent),
    description: apiEvent.description,
    cast: apiEvent.cast || [],
    crew: apiEvent.crew || [],
    trailerUrl: apiEvent.trailerUrl,
    status: apiEvent.status,
    upcomingShows: (apiEvent.upcomingShows || []).map(show => ({
      id: show._id || show.id,
      startTime: show.startTime,
      venueName: show.venue?.name || 'Unknown Venue',
      venueCity: show.venue?.location?.city || '',
      availableSeats: show.availableSeats || 0,
    })),
  };
};
