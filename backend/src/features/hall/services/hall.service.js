import * as hallRepo from '../repositories/hall.repository.js';
import * as venueRepo from '../../venue/repositories/venue.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const createHall = async (data, adminId) => {
  // 1. Verify Venue exists, is active, and not soft-deleted
  const venue = await venueRepo.findVenueById(data.venueId);
  if (!venue) {
    throw new AppError('Venue not found', 404, ERROR_CODES.NOT_FOUND);
  }
  if (!venue.isActive) {
    throw new AppError('Cannot create a hall in an inactive venue', 400, ERROR_CODES.VENUE_INACTIVE);
  }

  // 2. Intra-venue uniqueness check for Hall name
  const existingHall = await hallRepo.findHallByNameAndVenue(data.name, data.venueId);
  if (existingHall) {
    throw new AppError(
      `A hall named "${data.name}" already exists in this venue.`,
      409,
      ERROR_CODES.DUPLICATE_HALL
    );
  }

  const newHall = await hallRepo.createHall(data);

  await logAuditAction({
    userId: adminId,
    action: 'HALL_CREATED',
    entityType: 'Hall',
    entityId: newHall.id,
    details: { venueId: data.venueId, name: data.name }
  });

  return newHall;
};

export const updateHall = async (id, data, adminId) => {
  const existingHall = await hallRepo.findHallById(id);
  if (!existingHall) {
    throw new AppError('Hall not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  if (data.name && data.name !== existingHall.name) {
    const duplicate = await hallRepo.findHallByNameAndVenue(data.name, existingHall.venueId);
    if (duplicate && duplicate.id !== id) {
      throw new AppError(
        `A hall named "${data.name}" already exists in this venue.`,
        409,
        ERROR_CODES.DUPLICATE_HALL
      );
    }
  }

  const updatedHall = await hallRepo.updateHall(id, data);

  await logAuditAction({
    userId: adminId,
    action: 'HALL_UPDATED',
    entityType: 'Hall',
    entityId: id,
    details: { updatedFields: Object.keys(data) }
  });

  return updatedHall;
};

export const updateHallStatus = async (id, isActive, adminId) => {
  const existingHall = await hallRepo.findHallById(id);
  if (!existingHall) {
    throw new AppError('Hall not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // Future Rule Documented: Cannot be deactivated if it contains active or scheduled Shows.
  // TODO: Verify against shows table once implemented.

  const updatedHall = await hallRepo.updateHall(id, { isActive });

  await logAuditAction({
    userId: adminId,
    action: 'HALL_STATUS_CHANGED',
    entityType: 'Hall',
    entityId: id,
    details: { isActive }
  });

  return updatedHall;
};

export const deleteHall = async (id, adminId) => {
  const existingHall = await hallRepo.findHallById(id);
  if (!existingHall) {
    throw new AppError('Hall not found or already deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // Future Rule Documented: Block deletion if Shows exist.
  // TODO: Check dependencies before deletion.

  await hallRepo.softDeleteHall(id);

  await logAuditAction({
    userId: adminId,
    action: 'HALL_DELETED',
    entityType: 'Hall',
    entityId: id,
    details: { venueId: existingHall.venueId }
  });
};

export const getHallById = async (id) => {
  const hall = await hallRepo.findHallById(id);
  if (!hall) {
    throw new AppError('Hall not found', 404, ERROR_CODES.NOT_FOUND);
  }
  return hall;
};

export const getHalls = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const where = {};

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { venue: { name: { contains: query.search, mode: 'insensitive' } } },
      { venue: { city: { contains: query.search, mode: 'insensitive' } } }
    ];
  }

  if (query.isActive !== undefined) {
    where.isActive = query.isActive === 'true';
  }
  
  if (query.venueId) {
    where.venueId = query.venueId;
  }

  const allowedSortFields = ['name', 'createdAt', 'updatedAt', 'venueName'];
  let sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  const orderBy = sortBy === 'venueName' 
    ? { venue: { name: sortOrder } } 
    : { [sortBy]: sortOrder };

  const { halls, total } = await hallRepo.findHalls(where, skip, limit, orderBy);

  return {
    data: halls,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};
