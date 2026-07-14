import * as discoveryRepo from '../repositories/show-discovery.repository.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

// --- HELPER METHODS --- //

const validateShowVisibility = (show) => {
  if (!show || show.deletedAt || show.event.deletedAt || show.venue.deletedAt || show.hall.deletedAt) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }

  if (show.event.status !== 'PUBLISHED' || !show.venue.isActive || !show.hall.isActive) {
    throw new AppError('Show is not currently available', 400, ERROR_CODES.SHOW_NOT_AVAILABLE);
  }

  if (show.status === 'CANCELLED') {
    throw new AppError('This show has been cancelled', 400, ERROR_CODES.SHOW_NOT_AVAILABLE);
  }

  if (['BOOKING_CLOSED', 'RUNNING', 'COMPLETED'].includes(show.status)) {
    throw new AppError('Booking is closed for this show', 400, ERROR_CODES.SHOW_BOOKING_CLOSED);
  }
};

const buildShowDetailsDTO = (show, pricings) => {
  return {
    id: show.id,
    startTime: show.startTime,
    endTime: show.endTime,
    screenFormat: show.screenFormat,
    status: show.status,
    event: {
      id: show.event.id,
      title: show.event.title,
      description: show.event.description,
      posterUrl: show.event.posterUrl,
      genre: show.event.genre,
      language: show.event.language,
      certificate: show.event.certificate,
      durationMinutes: show.event.durationMinutes
    },
    venue: {
      id: show.venue.id,
      name: show.venue.name,
      address: show.venue.address,
      city: show.venue.city,
      state: show.venue.state
    },
    hall: {
      id: show.hall.id,
      name: show.hall.name
    },
    pricing: pricings.map(p => ({
      categoryId: p.seatCategoryId,
      price: Number(p.price)
    }))
  };
};

const buildSeatCategories = (showSeats, showPricings) => {
  const categoryMap = new Map();

  // Create a quick lookup for pricing
  const pricingLookup = {};
  for (const p of showPricings) {
    pricingLookup[p.seatCategoryId] = Number(p.price);
  }

  // Extract unique categories from seats
  for (const ss of showSeats) {
    const cat = ss.seat.category;
    if (!categoryMap.has(cat.id)) {
      categoryMap.set(cat.id, {
        id: cat.id,
        name: cat.name,
        color: cat.color,
        price: pricingLookup[cat.id] ?? null
      });
    }
  }

  return Array.from(categoryMap.values());
};

const buildAvailabilitySummary = (showSeats) => {
  const summary = {
    available: 0,
    held: 0,
    booked: 0,
    blocked: 0
  };

  for (const ss of showSeats) {
    if (ss.status === 'AVAILABLE') summary.available++;
    else if (ss.status === 'HELD') summary.held++;
    else if (ss.status === 'BOOKED') summary.booked++;
    else if (ss.status === 'BLOCKED') summary.blocked++;
  }

  return summary;
};

const buildSeatDTO = (showSeat) => {
  return {
    showSeatId: showSeat.id,
    rowIdentifier: showSeat.seat.rowIdentifier,
    seatNumber: showSeat.seat.seatNumber,
    categoryId: showSeat.seat.category.id,
    status: showSeat.status
  };
};

// --- SERVICE METHODS --- //

export const getShowDetails = async (showId) => {
  const show = await discoveryRepo.findPublicShowDetails(showId);
  validateShowVisibility(show);

  const pricings = await discoveryRepo.findShowPricing(showId);
  return buildShowDetailsDTO(show, pricings);
};

export const getSeatMap = async (showId) => {
  // 1. Re-validate show exists and is bookable to prevent exposing internal layouts
  const show = await discoveryRepo.findPublicShowDetails(showId);
  validateShowVisibility(show);

  // 2. Fetch seats and pricings
  const showSeats = await discoveryRepo.findPublicShowSeats(showId);
  const showPricings = await discoveryRepo.findShowPricing(showId);

  // 3. Build DTO
  const categories = buildSeatCategories(showSeats, showPricings);
  const availabilitySummary = buildAvailabilitySummary(showSeats);
  const seats = showSeats.map(buildSeatDTO);

  return {
    availabilitySummary,
    categories,
    seats
  };
};
