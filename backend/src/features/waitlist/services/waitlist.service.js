import * as waitlistRepo from '../repositories/waitlist.repository.js';
import * as seatHoldService from '../../booking/services/seat-hold.service.js';
import prisma from '../../../config/db.config.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import logger from '../../../config/logger.config.js';

export const registerWaitlist = async (userId, showId, seatCategoryId) => {
  // 1. Check if user is already waitlisted
  const existing = await waitlistRepo.checkExistingEntry(userId, showId, seatCategoryId);
  if (existing) {
    throw new AppError('You are already on the waitlist for this category.', 400, ERROR_CODES.WAITLIST_ALREADY_EXISTS);
  }

  // 2. Check if the show/category actually exists
  const show = await prisma.show.findUnique({
    where: { id: showId },
    include: { showSeats: { where: { seat: { seatCategoryId } }, take: 1 } }
  });

  if (!show || show.showSeats.length === 0) {
    throw new AppError('Invalid show or seat category.', 404, ERROR_CODES.NOT_FOUND);
  }

  // 3. Prevent waitlisting if user already has active holds in this category
  const activeHolds = await seatHoldService.getUserHolds(userId);
  if (activeHolds && activeHolds.length > 0) {
    // We would need to fetch the physical seat metadata to determine if it's the same category.
    // To save DB trips, we can quickly scan if they hold ANY seats for this show,
    // and if so, fetch details. For strict validation:
    const showHolds = activeHolds.filter(h => h.payload.showId === showId);
    if (showHolds.length > 0) {
      const heldSeatIds = showHolds.map(h => h.payload.seatId);
      const heldCategorySeats = await prisma.seat.findMany({
        where: { id: { in: heldSeatIds }, seatCategoryId }
      });
      if (heldCategorySeats.length > 0) {
        throw new AppError('You currently hold seats in this category.', 400, ERROR_CODES.WAITLIST_ALREADY_HELD);
      }
    }
  }

  // 4. Prevent waitlisting if user already has booked seats in this category
  const existingBookings = await prisma.booking.findMany({
    where: {
      userId,
      status: { in: ['PENDING', 'BOOKING_CONFIRMED'] },
      bookingSeats: {
        some: {
          showSeat: {
            showId,
            seat: { seatCategoryId }
          }
        }
      }
    }
  });

  if (existingBookings.length > 0) {
    throw new AppError('You already have a booking in this category.', 400, ERROR_CODES.WAITLIST_ALREADY_BOOKED);
  }

  // 5. Create Waitlist Entry
  const waitlist = await waitlistRepo.createWaitlistEntry(userId, showId, seatCategoryId);

  logger.info(`[WAITLIST_CREATED] User ${userId} joined waitlist for show ${showId} category ${seatCategoryId}`);
  
  return waitlist;
};

export const getMyWaitlist = async (userId, query) => {
  const page = query.page ? parseInt(query.page, 10) : 1;
  const limit = query.limit ? parseInt(query.limit, 10) : 10;
  const skip = (page - 1) * limit;

  const { items, total } = await waitlistRepo.findCustomerWaitlist(userId, skip, limit);

  return {
    items: items.map(w => ({
      id: w.id,
      status: w.status,
      createdAt: w.createdAt,
      categoryName: w.category.name,
      showId: w.show.id,
      eventTitle: w.show.event.title,
      venueName: w.show.venue.name,
      hallName: w.show.hall.name,
      startTime: w.show.startTime
    })),
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const removeWaitlist = async (userId, waitlistId) => {
  const result = await waitlistRepo.deleteWaitlistEntry(waitlistId, userId);
  if (result.count === 0) {
    throw new AppError('Waitlist entry not found or you do not have permission to remove it.', 404, ERROR_CODES.WAITLIST_NOT_FOUND);
  }

  logger.info(`[WAITLIST_REMOVED] User ${userId} removed waitlist entry ${waitlistId}`);
  return { message: 'Removed from waitlist successfully' };
};
