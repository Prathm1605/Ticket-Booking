import * as pricingRepo from '../repositories/show-pricing.repository.js';
import * as categoryRepo from '../../seat-category/repositories/seat-category.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

const VALID_SHOW_STATES = ['SCHEDULED', 'BOOKING_OPEN'];

const verifyShowOwnershipAndStatus = async (showId, organizerId) => {
  const show = await pricingRepo.getShowDetailsForPricing(showId);
  if (!show) {
    throw new AppError('Show not found', 404, ERROR_CODES.SHOW_NOT_FOUND);
  }

  if (show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  if (!VALID_SHOW_STATES.includes(show.status)) {
    throw new AppError(
      `Pricing cannot be modified. Show status is ${show.status}. Expected SCHEDULED or BOOKING_OPEN.`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  return show;
};

export const createPricing = async (data, organizerId) => {
  await verifyShowOwnershipAndStatus(data.showId, organizerId);

  const category = await categoryRepo.findCategoryById(data.seatCategoryId);
  if (!category) {
    throw new AppError('Seat Category not found', 404, ERROR_CODES.SEAT_CATEGORY_NOT_FOUND);
  }

  const existing = await pricingRepo.findPricingByCompositeKey(data.showId, data.seatCategoryId);
  if (existing) {
    throw new AppError('Pricing already exists for this Seat Category and Show', 409, ERROR_CODES.DUPLICATE_SHOW_PRICING);
  }

  const newPricing = await pricingRepo.createPricing(data);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_PRICING_CREATED',
    entityType: 'ShowPricing',
    entityId: newPricing.id,
    details: { showId: data.showId, seatCategoryId: data.seatCategoryId, price: data.price }
  });

  return newPricing;
};

export const bulkCreatePricing = async (pricings, organizerId) => {
  if (pricings.length === 0) return { count: 0 };

  // Assume all pricings belong to the same show for bulk creation to optimize checks
  const showId = pricings[0].showId;
  await verifyShowOwnershipAndStatus(showId, organizerId);

  // Validate internal payload overlaps
  const categoryIds = new Set();
  for (const p of pricings) {
    if (p.showId !== showId) {
      throw new AppError('Bulk creation must target a single show at a time', 400, ERROR_CODES.VALIDATION_FAILED);
    }
    if (categoryIds.has(p.seatCategoryId)) {
      throw new AppError(`Duplicate category ${p.seatCategoryId} in payload`, 400, ERROR_CODES.VALIDATION_FAILED);
    }
    categoryIds.add(p.seatCategoryId);
  }

  // Validate categories exist
  for (const catId of categoryIds) {
    const category = await categoryRepo.findCategoryById(catId);
    if (!category) {
      throw new AppError(`Seat Category ${catId} not found`, 404, ERROR_CODES.SEAT_CATEGORY_NOT_FOUND);
    }
  }

  // Check DB for existing pricing
  const collision = await pricingRepo.checkBulkCollisions(showId, Array.from(categoryIds));
  if (collision) {
    throw new AppError(
      `Pricing already exists for category ${collision.seatCategoryId}`,
      409,
      ERROR_CODES.DUPLICATE_SHOW_PRICING
    );
  }

  const result = await pricingRepo.bulkCreatePricing(pricings);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_PRICING_BULK_CREATED',
    entityType: 'Show',
    entityId: showId,
    details: { totalCreated: result.count }
  });

  return result;
};

export const getPricingById = async (id, organizerId) => {
  const pricing = await pricingRepo.findPricingById(id);
  if (!pricing) {
    throw new AppError('Show Pricing not found', 404, ERROR_CODES.SHOW_PRICING_NOT_FOUND);
  }

  if (pricing.show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  return pricing;
};

export const getShowPricing = async (query, organizerId) => {
  const page = parseInt(query.page, 10) || 1;
  let limit = parseInt(query.limit, 10) || 10;
  if (limit > 100) limit = 100;
  const skip = (page - 1) * limit;

  // Enforce organizer ownership implicitly by forcing relation checks
  const where = {
    show: {
      event: {
        organizerId
      }
    }
  };

  if (query.showId) where.showId = query.showId;
  if (query.seatCategoryId) where.seatCategoryId = query.seatCategoryId;

  const allowedSortFields = ['price', 'seatCategoryId', 'showId', 'id'];
  let sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'id';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  const orderBy = { [sortBy]: sortOrder };

  const { data, total } = await pricingRepo.paginatePricing(where, skip, limit, orderBy);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const updatePricing = async (id, price, organizerId) => {
  const pricing = await pricingRepo.findPricingById(id);
  if (!pricing) {
    throw new AppError('Show Pricing not found', 404, ERROR_CODES.SHOW_PRICING_NOT_FOUND);
  }

  if (pricing.show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  if (!VALID_SHOW_STATES.includes(pricing.show.status)) {
    throw new AppError(
      `Pricing cannot be modified. Show status is ${pricing.show.status}. Expected SCHEDULED or BOOKING_OPEN.`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  // Documented Dependency: Prevent price modifications once bookings exist.
  // TODO: Check if any confirmed bookings exist for this show before allowing price update.

  const updatedPricing = await pricingRepo.updatePricing(id, price);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_PRICING_UPDATED',
    entityType: 'ShowPricing',
    entityId: id,
    details: { oldPrice: pricing.price, newPrice: price }
  });

  return updatedPricing;
};

export const deletePricing = async (id, organizerId) => {
  const pricing = await pricingRepo.findPricingById(id);
  if (!pricing) {
    throw new AppError('Show Pricing not found', 404, ERROR_CODES.SHOW_PRICING_NOT_FOUND);
  }

  if (pricing.show.event.organizerId !== organizerId) {
    throw new AppError('Forbidden: You do not own this show', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  if (!VALID_SHOW_STATES.includes(pricing.show.status)) {
    throw new AppError(
      `Pricing cannot be deleted. Show status is ${pricing.show.status}. Expected SCHEDULED or BOOKING_OPEN.`,
      400,
      ERROR_CODES.INVALID_SHOW_STATE
    );
  }

  // Documented Dependency: Prevent deletion once bookings exist.
  // TODO: Check if any confirmed bookings exist before deletion.

  await pricingRepo.deletePricing(id);

  await logAuditAction({
    userId: organizerId,
    action: 'SHOW_PRICING_DELETED',
    entityType: 'ShowPricing',
    entityId: id,
    details: { showId: pricing.showId, seatCategoryId: pricing.seatCategoryId, price: pricing.price }
  });
};
