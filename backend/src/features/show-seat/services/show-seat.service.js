import * as showSeatRepo from '../repositories/show-seat.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const generateShowSeats = async (showId, organizerId) => {
  const show = await showSeatRepo.getShowForGeneration(showId);
  
  if (!show) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }

  if (show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  if (show.status !== 'SCHEDULED') {
    throw new AppError(
      `Seat generation is only allowed for SCHEDULED shows. Current status is ${show.status}.`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  const physicalSeats = show.hall.seats;
  if (physicalSeats.length === 0) {
    throw new AppError('No seats found in the assigned Hall layout', 400, ERROR_CODES.SEAT_GENERATION_FAILED);
  }

  const isAlreadyGenerated = await showSeatRepo.showAlreadyGenerated(showId, physicalSeats.length);
  if (isAlreadyGenerated) {
    throw new AppError('Show seats have already been fully generated for this show', 409, ERROR_CODES.SHOW_ALREADY_GENERATED);
  }

  const payload = physicalSeats.map(seat => ({
    showId: showId,
    seatId: seat.id,
    status: 'AVAILABLE'
  }));

  const result = await showSeatRepo.bulkGenerateShowSeats(payload);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_SEATS_GENERATED',
    entityType: 'Show',
    entityId: showId,
    details: { totalGenerated: result.count }
  });

  return result;
};

export const getShowSeats = async (showId, query) => {
  const page = parseInt(query.page, 10) || 1;
  let limit = parseInt(query.limit, 10) || 500;
  if (limit > 500) limit = 500; // Allow large pages for seat maps
  const skip = (page - 1) * limit;

  // Verify show exists to prevent returning empty lists for non-existent shows
  const show = await showSeatRepo.getShowForGeneration(showId);
  if (!show) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }

  // We sort by rowIdentifier ASC and seatNumber ASC by default to easily group rows
  const orderByArray = [
    { seat: { rowIdentifier: 'asc' } },
    { seat: { seatNumber: 'asc' } }
  ];

  const { data, total } = await showSeatRepo.findShowSeats(showId, query, skip, limit, orderByArray);

  return {
    data,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const bulkUpdateStatus = async (showId, showSeatIds, status, organizerId) => {
  const show = await showSeatRepo.getShowForGeneration(showId);
  if (!show) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }

  if (show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  const existingSeats = await showSeatRepo.findShowSeatsByIds(showId, showSeatIds);
  if (existingSeats.length !== showSeatIds.length) {
    throw new AppError('One or more ShowSeats could not be found for this show', 404, ERROR_CODES.SEAT_GENERATION_FAILED);
  }

  // Prevent Organizers from manually changing seats that are HELD or BOOKED
  for (const seat of existingSeats) {
    if (['HELD', 'BOOKED'].includes(seat.status)) {
      throw new AppError(
        `Cannot manually block or unblock seat ${seat.id} because it is currently ${seat.status}`,
        400,
        ERROR_CODES.INVALID_SEAT_STATUS_TRANSITION
      );
    }
  }

  const result = await showSeatRepo.bulkUpdateStatus(showId, showSeatIds, status);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_SEATS_STATUS_UPDATED',
    entityType: 'Show',
    entityId: showId,
    details: { updatedCount: result.count, newStatus: status }
  });

  return result;
};
