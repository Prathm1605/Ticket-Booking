import * as discoveryRepo from '../repositories/event-discovery.repository.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

// --- HELPER METHODS --- //

const calculateStartingPrice = (showIds, pricingMap) => {
  let startingPrice = null;
  for (const showId of showIds) {
    const prices = pricingMap[showId];
    if (prices && prices.length > 0) {
      const minShowPrice = Math.min(...prices);
      if (startingPrice === null || minShowPrice < startingPrice) {
        startingPrice = minShowPrice;
      }
    }
  }
  return startingPrice;
};

const calculateUpcomingShowCount = (shows) => {
  return shows.length;
};

const buildEventCard = (event, shows, pricingMap) => {
  const eventShows = shows.filter(s => s.eventId === event.id);
  const showIds = eventShows.map(s => s.id);
  
  return {
    id: event.id,
    title: event.title,
    posterUrl: event.posterUrl,
    genre: event.genre,
    language: event.language,
    certificate: event.certificate,
    durationMinutes: event.durationMinutes,
    nextAvailableShow: eventShows.length > 0 ? eventShows[0].startTime : null,
    upcomingShowCount: calculateUpcomingShowCount(eventShows),
    startingPrice: calculateStartingPrice(showIds, pricingMap)
  };
};

const buildEventDetails = (event, shows, pricingMap) => {
  const showIds = shows.map(s => s.id);
  
  const upcomingShowsDTO = shows.map(show => ({
    id: show.id,
    startTime: show.startTime,
    status: show.status,
    venue: {
      name: show.venue.name,
      city: show.venue.city,
      state: show.venue.state,
      address: show.venue.address
    },
    hall: {
      name: show.hall.name
    }
  }));

  return {
    id: event.id,
    title: event.title,
    description: event.description,
    posterUrl: event.posterUrl,
    genre: event.genre,
    language: event.language,
    certificate: event.certificate,
    durationMinutes: event.durationMinutes,
    upcomingShows: upcomingShowsDTO,
    startingPrice: calculateStartingPrice(showIds, pricingMap)
  };
};

const fetchAndMapPricing = async (shows) => {
  const showIds = shows.map(s => s.id);
  const pricings = await discoveryRepo.findStartingPriceForShows(showIds);
  
  const pricingMap = {};
  for (const p of pricings) {
    if (!pricingMap[p.showId]) {
      pricingMap[p.showId] = [];
    }
    pricingMap[p.showId].push(Number(p.price));
  }
  return pricingMap;
};

// --- SERVICE METHODS --- //

export const getEvents = async (query) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const where = {};
  
  // Search
  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
      { genre: { contains: query.search, mode: 'insensitive' } },
      { language: { contains: query.search, mode: 'insensitive' } }
    ];
  }

  // Filters
  if (query.genre) where.genre = { contains: query.genre, mode: 'insensitive' };
  if (query.language) where.language = { contains: query.language, mode: 'insensitive' };
  if (query.certificate) where.certificate = { equals: query.certificate, mode: 'insensitive' };

  // Note: City and Date filters apply to Shows, not directly to Event. 
  // If City/Date are provided, we should ideally restrict events to those that HAVE matching shows.
  if (query.city || query.date) {
    // If filtering by city or date, we only return events that have at least one matching show
    const showWhere = {
      deletedAt: null,
      status: { in: ['SCHEDULED', 'BOOKING_OPEN'] },
      startTime: { gt: new Date() },
      venue: { isActive: true, deletedAt: null },
      hall: { isActive: true, deletedAt: null }
    };
    
    if (query.city) {
      showWhere.venue.city = { equals: query.city, mode: 'insensitive' };
    }
    
    if (query.date) {
      const startOfDay = new Date(query.date);
      startOfDay.setUTCHours(0, 0, 0, 0);
      const endOfDay = new Date(query.date);
      endOfDay.setUTCHours(23, 59, 59, 999);

      showWhere.startTime = {
        ...showWhere.startTime,
        gte: startOfDay > new Date() ? startOfDay : new Date(),
        lte: endOfDay
      };
    }
    
    where.shows = { some: showWhere };
  }

  // Sorting
  let orderBy = { createdAt: 'desc' }; // default newest
  if (query.sort === 'title') {
    orderBy = { title: 'asc' };
  }
  // If sort is 'upcoming', we handle it in memory if possible, 
  // or we leave default to newest since we can't sort by relation aggregate easily in Prisma.
  // We'll stick to Prisma's sorting capabilities here for DB, and maybe sort memory after if needed.
  // For 'upcoming', let's sort by createdAt for the DB fetch to keep it simple, 
  // but if the user wants 'upcoming' across all events, we have to do it in memory for the whole table? 
  // Actually, 'upcoming' sorting across paginated events without raw SQL is hard. 
  // The Featured endpoint handles 'upcoming' effectively. 
  // We'll fallback to `createdAt: desc` for standard list if sort='upcoming' is passed, 
  // or we can sort the page results. Let's just sort the page results.

  const { events, total } = await discoveryRepo.findPublicEvents(where, skip, limit, orderBy);

  const eventIds = events.map(e => e.id);
  const shows = await discoveryRepo.findBookableShowsForEvents(eventIds, query.city, query.date);
  const pricingMap = await fetchAndMapPricing(shows);

  let eventCards = events.map(event => buildEventCard(event, shows, pricingMap));

  if (query.sort === 'upcoming') {
    eventCards.sort((a, b) => {
      if (!a.nextAvailableShow) return 1;
      if (!b.nextAvailableShow) return -1;
      return new Date(a.nextAvailableShow) - new Date(b.nextAvailableShow);
    });
  }

  return {
    data: eventCards,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const getFeaturedEvents = async () => {
  const events = await discoveryRepo.findFeaturedEvents(10);
  const eventIds = events.map(e => e.id);
  const shows = await discoveryRepo.findBookableShowsForEvents(eventIds);
  const pricingMap = await fetchAndMapPricing(shows);

  let eventCards = events.map(event => buildEventCard(event, shows, pricingMap));

  // Sort by nearest upcoming show
  eventCards.sort((a, b) => {
    if (!a.nextAvailableShow) return 1;
    if (!b.nextAvailableShow) return -1;
    return new Date(a.nextAvailableShow) - new Date(b.nextAvailableShow);
  });

  return { data: eventCards };
};

export const getEventDetails = async (id, query) => {
  const event = await discoveryRepo.findEventDetails(id);
  if (!event) {
    throw new AppError('Event not found or not published', 404, ERROR_CODES.EVENT_NOT_FOUND);
  }

  const shows = await discoveryRepo.findBookableShowsForEvents([id], query.city, query.date);
  const pricingMap = await fetchAndMapPricing(shows);

  const eventDetails = buildEventDetails(event, shows, pricingMap);

  return { data: eventDetails };
};
