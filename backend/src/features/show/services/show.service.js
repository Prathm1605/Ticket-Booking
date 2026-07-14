import * as showRepo from '../repositories/show.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

// Centralized State Transition Map
const STATUS_TRANSITIONS = {
  SCHEDULED: ['BOOKING_OPEN', 'CANCELLED'],
  BOOKING_OPEN: ['BOOKING_CLOSED'],
  BOOKING_CLOSED: ['RUNNING'],
  RUNNING: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: []
};

const validateShowTimes = (startTime, endTime, availableFrom, bookingCloseTime) => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  const avail = new Date(availableFrom);
  const close = new Date(bookingCloseTime);

  if (start >= end) {
    throw new AppError('startTime must be before endTime', 400, ERROR_CODES.INVALID_SHOW_TIME);
  }
  if (avail >= close) {
    throw new AppError('availableFrom must be before bookingCloseTime', 400, ERROR_CODES.INVALID_SHOW_TIME);
  }
  if (close >= start) {
    throw new AppError('bookingCloseTime must be before startTime', 400, ERROR_CODES.INVALID_SHOW_TIME);
  }
};

const enforceOwnershipAndGetShow = async (id, organizerId) => {
  const show = await showRepo.findShowById(id);
  if (!show) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }
  if (show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }
  return show;
};

export const createShow = async (data, organizerId) => {
  const event = await showRepo.verifyEventAndOwnership(data.eventId, organizerId);
  if (!event) {
    throw new AppError('Event not found, not published, or you do not have permission', 404, ERROR_CODES.EVENT_NOT_PUBLISHED);
  }

  const hall = await showRepo.verifyVenueAndHall(data.venueId, data.hallId);
  if (!hall) {
    throw new AppError('Venue or Hall is inactive, deleted, or mismatched', 400, ERROR_CODES.HALL_NOT_FOUND);
  }

  validateShowTimes(data.startTime, data.endTime, data.availableFrom, data.bookingCloseTime);

  const overlap = await showRepo.checkHallAvailability(data.hallId, data.startTime, data.endTime);
  if (overlap) {
    throw new AppError('Hall is already booked for the selected time range', 409, ERROR_CODES.HALL_ALREADY_BOOKED);
  }

  const newShow = await showRepo.createShow({ ...data, status: 'SCHEDULED' });

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_CREATED',
    entityType: 'Show',
    entityId: newShow.id,
    details: { eventId: data.eventId, hallId: data.hallId, startTime: data.startTime }
  });

  return newShow;
};

export const updateShow = async (id, data, organizerId) => {
  const show = await enforceOwnershipAndGetShow(id, organizerId);

  if (['RUNNING', 'COMPLETED', 'CANCELLED'].includes(show.status)) {
    throw new AppError(`Cannot update show in ${show.status} state`, 400, ERROR_CODES.INVALID_SHOW_STATE);
  }

  // Documented Future Block:
  // TODO: Prevent changing venue, hall, or times if booking has started (status: BOOKING_OPEN) because tickets may have already been sold.

  const mergedData = { ...show, ...data };
  validateShowTimes(mergedData.startTime, mergedData.endTime, mergedData.availableFrom, mergedData.bookingCloseTime);

  if (data.venueId || data.hallId) {
    const venueIdToUse = data.venueId || show.venueId;
    const hallIdToUse = data.hallId || show.hallId;
    const hall = await showRepo.verifyVenueAndHall(venueIdToUse, hallIdToUse);
    if (!hall) {
      throw new AppError('Venue or Hall is inactive, deleted, or mismatched', 400, ERROR_CODES.HALL_NOT_FOUND);
    }
  }

  const hallIdToCheck = data.hallId || show.hallId;
  const startTimeToCheck = data.startTime || show.startTime;
  const endTimeToCheck = data.endTime || show.endTime;

  const overlap = await showRepo.checkHallAvailability(hallIdToCheck, startTimeToCheck, endTimeToCheck, id);
  if (overlap) {
    throw new AppError('Hall is already booked for the updated time range', 409, ERROR_CODES.HALL_ALREADY_BOOKED);
  }

  const updatedShow = await showRepo.updateShow(id, data);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_UPDATED',
    entityType: 'Show',
    entityId: id,
    details: { updatedFields: Object.keys(data) }
  });

  return updatedShow;
};

export const updateStatus = async (id, newStatus, organizerId) => {
  const show = await enforceOwnershipAndGetShow(id, organizerId);

  const allowedNextStates = STATUS_TRANSITIONS[show.status] || [];
  if (!allowedNextStates.includes(newStatus)) {
    throw new AppError(
      `Invalid state transition. Cannot move from ${show.status} to ${newStatus}`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  const updatedShow = await showRepo.updateStatus(id, newStatus);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_STATUS_CHANGED',
    entityType: 'Show',
    entityId: id,
    details: { oldStatus: show.status, newStatus }
  });

  return updatedShow;
};

export const getShows = async (query, organizerId) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Restrict implicitly by tracing event ownership
  const where = {
    event: {
      organizerId
    }
  };

  if (query.status) where.status = query.status;
  if (query.eventId) where.eventId = query.eventId;
  if (query.venueId) where.venueId = query.venueId;
  if (query.hallId) where.hallId = query.hallId;

  const allowedSortFields = ['createdAt', 'updatedAt', 'startTime', 'endTime'];
  const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'startTime';
  const sortOrder = query.sortOrder === 'desc' ? 'desc' : 'asc';

  const orderBy = { [sortBy]: sortOrder };

  const { data, total } = await showRepo.findShows(where, skip, limit, orderBy);

  return {
    data,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const getShowById = async (id, organizerId) => {
  const show = await enforceOwnershipAndGetShow(id, organizerId);
  return show;
};

export const deleteShow = async (id, organizerId) => {
  const show = await enforceOwnershipAndGetShow(id, organizerId);

  if (['BOOKING_OPEN', 'BOOKING_CLOSED', 'RUNNING', 'COMPLETED'].includes(show.status)) {
    throw new AppError(
      `Cannot delete show in ${show.status} state`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  // Documented Dependency: Prevent deletion if future bookings exist.
  // TODO: Check Booking table for this show ID before permitting soft deletion.

  await showRepo.softDeleteShow(id);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_DELETED',
    entityType: 'Show',
    entityId: id,
    details: { eventId: show.eventId, hallId: show.hallId }
  });
};
