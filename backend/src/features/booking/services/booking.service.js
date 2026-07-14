import * as bookingRepo from '../repositories/booking.repository.js';
import * as seatHoldService from './seat-hold.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import prisma from '../../../config/db.config.js';
import { cancelExpirationJob } from '../../../shared/services/hold-expiration.service.js';
import { waitlistQueue } from '../../../shared/queues/waitlist.queue.js';

export const holdSeats = async (userId, showId, seatIds) => {
  // 1. Fetch the seats to ensure they exist and belong to the correct show
  const showSeats = await bookingRepo.findShowSeats(showId, seatIds);
  if (showSeats.length !== seatIds.length) {
    throw new AppError('One or more requested seats are invalid for this show', 400, ERROR_CODES.INVALID_SHOW_SEAT);
  }

  // 2. Validate status from PostgreSQL
  for (const ss of showSeats) {
    if (ss.status === 'BOOKED') {
      throw new AppError(`Seat ${ss.seat.rowIdentifier}${ss.seat.seatNumber} is already booked`, 409, ERROR_CODES.SEAT_ALREADY_BOOKED);
    }
    if (ss.status === 'BLOCKED') {
      throw new AppError(`Seat ${ss.seat.rowIdentifier}${ss.seat.seatNumber} is blocked and unavailable`, 409, ERROR_CODES.SEAT_BLOCKED);
    }
  }

  // 3. Check current holds in Redis
  const currentHolds = await seatHoldService.getHoldStatus(showId, seatIds);
  
  const seatsToHold = [];
  
  for (const seatId of seatIds) {
    const holdPayload = currentHolds[seatId];
    if (holdPayload) {
      if (holdPayload.userId === userId) {
        // Customer already holds it, refresh TTL
        await seatHoldService.refreshHold(userId, showId, seatId);
      } else {
        // Someone else holds it
        throw new AppError(`Seat is currently held by another customer`, 409, ERROR_CODES.SEAT_ALREADY_HELD);
      }
    } else {
      seatsToHold.push(seatId);
    }
  }

  // 4. Execute atomic hold in Redis
  if (seatsToHold.length > 0) {
    const success = await seatHoldService.holdSeats(userId, showId, seatsToHold);
    if (!success) {
      // Race condition triggered and rolled back
      throw new AppError('Failed to lock seats. Some seats were just reserved by another customer.', 409, ERROR_CODES.SEAT_ALREADY_HELD);
    }
  }

  return { message: 'Seats held successfully' };
};

export const releaseSeats = async (userId, showId, seatIds) => {
  // Validation handles array non-empty, but we can just pass to Redis service
  await seatHoldService.releaseSeats(userId, showId, seatIds);
  return { message: 'Seats released successfully' };
};

export const getMyHolds = async (userId) => {
  // 1. Get raw holds with lazy cleanup from Redis service
  const holds = await seatHoldService.getUserHolds(userId);
  if (holds.length === 0) return { activeHolds: [] };

  // 2. We need to enrich this payload with Row, SeatNumber, Category, Price
  // We'll collect the unique showIds and seatIds to fetch metadata
  // Currently, holds span potentially multiple shows. 
  // Let's group by showId
  
  const holdsByShowId = {};
  for (const h of holds) {
    const { showId, seatId, expiresAt } = h.payload;
    if (!holdsByShowId[showId]) holdsByShowId[showId] = [];
    holdsByShowId[showId].push({ seatId, expiresAt });
  }

  const enrichedHolds = [];

  // Fetch metadata for each show's seats
  for (const showId in holdsByShowId) {
    const seatItems = holdsByShowId[showId];
    const seatIds = seatItems.map(s => s.seatId);
    
    // Fetch seat metadata
    const showSeats = await bookingRepo.findShowSeats(showId, seatIds);
    // Fetch pricing
    const showPricing = await bookingRepo.findShowPricing(showId);
    
    const pricingMap = {};
    showPricing.forEach(p => pricingMap[p.seatCategoryId] = Number(p.price));

    const showSeatMap = {};
    showSeats.forEach(ss => {
      showSeatMap[ss.seatId] = ss;
    });

    for (const item of seatItems) {
      const ss = showSeatMap[item.seatId];
      if (ss) {
        enrichedHolds.push({
          showId: ss.showId,
          showSeatId: ss.id, // The public ShowSeat ID
          seatId: ss.seatId, // The physical Seat ID
          rowIdentifier: ss.seat.rowIdentifier,
          seatNumber: ss.seat.seatNumber,
          categoryId: ss.seat.category.id,
          categoryName: ss.seat.category.name,
          categoryColor: ss.seat.category.color,
          price: pricingMap[ss.seat.category.id] ?? null,
          expiresAt: item.expiresAt
        });
      }
    }
  }

  return { activeHolds: enrichedHolds };
};

// --- BOOKING CREATION --- //

import crypto from 'crypto';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import { emitSeatBooked, emitSeatAvailable } from '../../../shared/services/socket.service.js';
import { NotificationType } from '../../../shared/notifications/notification.constants.js';
import { sendNotification } from '../../../shared/notifications/notification.service.js';

const generateBookingReference = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
  const entropy = crypto.randomBytes(4).toString('hex').toUpperCase(); // 8 chars
  return `BK${dateStr}-${entropy}`;
};

export const createBooking = async (userId, showId, seatIds) => {
  // 1. Verify Redis holds
  const holds = await seatHoldService.getHoldStatus(showId, seatIds);
  for (const seatId of seatIds) {
    const hold = holds[seatId];
    if (!hold || hold.userId !== userId) {
      throw new AppError('One or more requested seats are not held by you or the hold has expired', 400, ERROR_CODES.HOLD_EXPIRED);
    }
  }

  // 2. Fetch ShowSeats and verify availability
  const showSeats = await bookingRepo.findShowSeats(showId, seatIds);
  if (showSeats.length !== seatIds.length) {
    throw new AppError('One or more requested seats are invalid', 400, ERROR_CODES.INVALID_SHOW_SEAT);
  }

  for (const ss of showSeats) {
    if (ss.status === 'BOOKED' || ss.status === 'BLOCKED') {
      throw new AppError(`Seat ${ss.seat.rowIdentifier}${ss.seat.seatNumber} is unavailable`, 409, ERROR_CODES.INVALID_BOOKING_STATE);
    }
  }

  // 3. Compute Pricing completely natively (Do not trust frontend)
  const showPricing = await bookingRepo.findShowPricing(showId);
  const pricingMap = {};
  showPricing.forEach(p => pricingMap[p.seatCategoryId] = Number(p.price));

  let subtotal = 0;
  for (const ss of showSeats) {
    const price = pricingMap[ss.seat.category.id];
    if (price === undefined || price === null) {
      throw new AppError('Pricing configuration error for selected seats', 500, ERROR_CODES.INTERNAL_SERVER_ERROR);
    }
    subtotal += price;
  }

  const totalAmount = subtotal; // Placeholders for taxes/fees can be added here later

  // 4. Prepare Transaction Data
  const bookingReference = generateBookingReference();
  const bookingData = {
    bookingReference,
    userId,
    totalAmount,
    status: 'PENDING'
  };

  const bookingSeatsData = showSeats.map(ss => ({
    showSeatId: ss.id
  }));

  const showSeatIds = showSeats.map(ss => ss.id);

  // 5. Execute Prisma Transaction
  let booking;
  try {
    booking = await bookingRepo.createBookingTransaction(bookingData, bookingSeatsData, showSeatIds);
  } catch (err) {
    console.error('Transaction Error:', err);
    throw new AppError('Booking creation failed. Please try again.', 500, ERROR_CODES.BOOKING_CREATION_FAILED);
  }

  // 6. Asynchronous Redis Cleanup & Audit
  // This executes after DB commits successfully. If it fails, the DB is still correct.
  seatHoldService.releaseSeats(userId, showId, seatIds).catch(err => {
    console.error(`Failed to release redis holds after booking ${booking.id}`, err);
  });

  cancelExpirationJob(showId, userId).catch(err => {
    console.error(`Failed to cancel expiration job after booking ${booking.id}`, err);
  });

  await logAuditAction({
    userId,
    action: 'BOOKING_CREATED',
    entityType: 'Booking',
    entityId: booking.id,
    details: { bookingReference, totalAmount, showId, seatCount: seatIds.length }
  });

  emitSeatBooked(showId, seatIds);

  // 7. Return summary DTO
  return {
    bookingId: booking.id,
    bookingReference: booking.bookingReference,
    showId,
    totalAmount: booking.totalAmount,
    seatCount: seatIds.length,
    status: booking.status
  };
};

export const getBookingDetails = async (userId, bookingId) => {
  const booking = await bookingRepo.findBookingById(bookingId, userId);
  if (!booking) {
    throw new AppError('Booking not found', 404, ERROR_CODES.NOT_FOUND);
  }

  // Shape the DTO
  return {
    bookingId: booking.id,
    bookingReference: booking.bookingReference,
    totalAmount: booking.totalAmount,
    status: booking.status,
    createdAt: booking.createdAt,
    seats: booking.bookingSeats.map(bs => ({
      showSeatId: bs.showSeat.id,
      rowIdentifier: bs.showSeat.seat.rowIdentifier,
      seatNumber: bs.showSeat.seat.seatNumber,
      categoryName: bs.showSeat.seat.category.name
    })),
    show: booking.bookingSeats.length > 0 ? {
      showId: booking.bookingSeats[0].showSeat.show.id,
      eventTitle: booking.bookingSeats[0].showSeat.show.event.title,
      venueName: booking.bookingSeats[0].showSeat.show.venue.name,
      hallName: booking.bookingSeats[0].showSeat.show.hall.name,
      startTime: booking.bookingSeats[0].showSeat.show.startTime
    } : null
  };
};

export const getMyBookings = async (userId, query) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const { items, total } = await bookingRepo.findMyBookings(userId, skip, limit);

  return {
    items: items.map(b => ({
      bookingId: b.id,
      bookingReference: b.bookingReference,
      totalAmount: b.totalAmount,
      status: b.status,
      createdAt: b.createdAt,
      eventTitle: b.bookingSeats.length > 0 ? b.bookingSeats[0].showSeat.show.event.title : null
    })),
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

// --- CANCELLATION ENGINE --- //

export const cancelBooking = async (userId, bookingId) => {
  // 1. Fetch booking with payments and show seats
  const booking = await bookingRepo.findBookingForCancellation(bookingId, userId);
  
  if (!booking) {
    throw new AppError('Booking not found', 404, ERROR_CODES.BOOKING_NOT_FOUND);
  }

  // 2. Validate Ownership (already handled by repo, but good to be explicit)
  if (booking.userId !== userId) {
    throw new AppError('You do not own this booking', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  // 3. Validate Status
  if (booking.status === 'CANCELLED') {
    throw new AppError('Booking is already cancelled', 400, ERROR_CODES.BOOKING_ALREADY_CANCELLED);
  }
  
  if (booking.status !== 'BOOKING_CONFIRMED') {
    throw new AppError('Only confirmed bookings can be cancelled', 400, ERROR_CODES.BOOKING_CANNOT_BE_CANCELLED);
  }

  // 4. Validate Payment
  const successfulPayment = booking.payments.find(p => p.status === 'SUCCESS');
  if (!successfulPayment) {
    throw new AppError('Cannot cancel a booking without a successful payment record', 400, ERROR_CODES.BOOKING_CANNOT_BE_CANCELLED);
  }

  // 5. Validate Show Timing
  if (!booking.bookingSeats || booking.bookingSeats.length === 0) {
    throw new AppError('Corrupted booking state', 500, ERROR_CODES.INTERNAL_SERVER_ERROR);
  }
  
  const showStartTime = booking.bookingSeats[0].showSeat.show.startTime;
  if (new Date() >= showStartTime) {
    throw new AppError('Show has already started', 400, ERROR_CODES.SHOW_ALREADY_STARTED);
  }
  
  // TODO: Add strict 2-hour cancellation cutoff window logic here in the future

  // 6. Gather ShowSeat IDs to release
  const showSeatIds = booking.bookingSeats.map(bs => bs.showSeat.id);

  // 7. Execute Interactive Transaction
  try {
    await prisma.$transaction(async (tx) => {
      // Release seats back to available pool
      await bookingRepo.updateShowSeatStatuses(tx, showSeatIds, 'AVAILABLE');

      // Update Booking to CANCELLED
      await bookingRepo.updateBookingStatus(tx, bookingId, 'CANCELLED');
    });
  } catch (error) {
    console.error('Cancellation Transaction Error:', error);
    throw new AppError('Failed to cancel booking', 500, ERROR_CODES.INTERNAL_SERVER_ERROR);
  }

  await logAuditAction({
    userId,
    action: 'BOOKING_CANCELLED',
    entityType: 'Booking',
    entityId: bookingId,
    details: { bookingReference: booking.bookingReference, releasedSeatsCount: showSeatIds.length }
  });

  // TODO: Future integration with Refund Module here
  // Refund processing logic, payment reversals, and wallet credits will be triggered here.

  const showId = booking.bookingSeats[0].showSeat.show.id;
  const seatIds = booking.bookingSeats.map(bs => bs.showSeat.seatId);
  emitSeatAvailable(showId, seatIds);

  sendNotification(NotificationType.BOOKING_CANCELLED, ['EMAIL', 'SMS'], {
    email: booking.user.email,
    phone: booking.user.phoneNumber,
    bookingReference: booking.bookingReference
  }, `booking_cancelled_${bookingId}`).catch(err => console.error('Notification Error:', err));

  // Module 25: Trigger Waitlist Engine
  const categoriesToNotify = new Set(booking.bookingSeats.map(bs => bs.showSeat.seat.seatCategoryId));
  for (const categoryId of categoriesToNotify) {
    waitlistQueue.add('check-waitlist', {
      showId,
      seatCategoryId: categoryId,
      availableCount: 1 // could aggregate exactly how many
    }).catch(err => console.error('Waitlist queue error:', err));
  }

  return {
    bookingId,
    status: 'CANCELLED',
    message: 'Booking successfully cancelled and seats released.'
  };
};
