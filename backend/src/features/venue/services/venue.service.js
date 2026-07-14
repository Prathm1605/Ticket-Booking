import * as venueRepo from '../repositories/venue.repository.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import logger from '../../../config/logger.config.js';

export const createVenue = async (data, adminId) => {
  const existingVenue = await venueRepo.findVenueByUniqueComposite(
    data.name,
    data.address,
    data.city,
    data.state,
    data.country
  );

  if (existingVenue) {
    throw new AppError(
      'A venue with the exact same name, address, city, state, and country already exists.',
      409,
      ERROR_CODES.DUPLICATE_VENUE
    );
  }

  const newVenue = await venueRepo.createVenue({
    ...data,
    adminId
  });

  logger.info(`[AUDIT] VENUE_CREATED - Venue: ${newVenue.id} Admin: ${adminId}`);
  return newVenue;
};

export const updateVenue = async (id, data, adminId) => {
  const existingVenue = await venueRepo.findVenueById(id);
  if (!existingVenue) {
    throw new AppError('Venue not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // If unique fields are modified, verify there's no collision
  const checkName = data.name || existingVenue.name;
  const checkAddress = data.address || existingVenue.address;
  const checkCity = data.city || existingVenue.city;
  const checkState = data.state || existingVenue.state;
  const checkCountry = data.country || existingVenue.country;

  if (data.name || data.address || data.city || data.state || data.country) {
    const duplicate = await venueRepo.findVenueByUniqueComposite(
      checkName,
      checkAddress,
      checkCity,
      checkState,
      checkCountry
    );

    if (duplicate && duplicate.id !== id) {
      throw new AppError(
        'Update violates uniqueness: A venue with the same name, address, city, state, and country exists.',
        409,
        ERROR_CODES.DUPLICATE_VENUE
      );
    }
  }

  const updatedVenue = await venueRepo.updateVenue(id, data);

  logger.info(`[AUDIT] VENUE_UPDATED - Venue: ${id} Admin: ${adminId}`);
  return updatedVenue;
};

export const updateVenueStatus = async (id, isActive, adminId) => {
  const existingVenue = await venueRepo.findVenueById(id);
  if (!existingVenue) {
    throw new AppError('Venue not found or deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  const updatedVenue = await venueRepo.updateVenue(id, { isActive });

  logger.info(`[AUDIT] VENUE_STATUS_CHANGED - Venue: ${id} isActive: ${isActive} Admin: ${adminId}`);
  return updatedVenue;
};

export const deleteVenue = async (id, adminId) => {
  const existingVenue = await venueRepo.findVenueById(id);
  if (!existingVenue) {
    throw new AppError('Venue not found or already deleted', 404, ERROR_CODES.NOT_FOUND);
  }

  // Future rule: Once Hall Management is implemented, prevent delete if Halls exist.
  // TODO: Add Hall check here when Halls module is built.

  await venueRepo.softDeleteVenue(id);

  logger.info(`[AUDIT] VENUE_DELETED - Venue: ${id} Admin: ${adminId}`);
};

export const getVenueById = async (id) => {
  const venue = await venueRepo.findVenueById(id);
  if (!venue) {
    throw new AppError('Venue not found', 404, ERROR_CODES.NOT_FOUND);
  }
  return venue;
};

export const getVenues = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const where = {};

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { city: { contains: query.search, mode: 'insensitive' } },
      { state: { contains: query.search, mode: 'insensitive' } },
      { country: { contains: query.search, mode: 'insensitive' } }
    ];
  }

  if (query.isActive !== undefined) {
    where.isActive = query.isActive === 'true';
  }

  const allowedSortFields = ['name', 'city', 'createdAt', 'updatedAt'];
  const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  const orderBy = { [sortBy]: sortOrder };

  const { venues, total } = await venueRepo.findVenues(where, skip, limit, orderBy);

  return {
    data: venues,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};
