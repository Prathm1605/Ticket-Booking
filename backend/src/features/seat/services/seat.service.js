import * as seatRepo from '../repositories/seat.repository.js';
import * as hallRepo from '../../hall/repositories/hall.repository.js';
import * as categoryRepo from '../../seat-category/repositories/seat-category.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const bulkCreateSeats = async (hallId, rowsDef, adminId) => {
  // 1. Verify Hall exists
  const hall = await hallRepo.findHallById(hallId);
  if (!hall) {
    throw new AppError('Hall not found', 404, ERROR_CODES.NOT_FOUND);
  }

  // 2. Map distinct category IDs and verify they exist
  const categoryIds = [...new Set(rowsDef.map(r => r.seatCategoryId))];
  for (const catId of categoryIds) {
    const category = await categoryRepo.findCategoryById(catId);
    if (!category) {
      throw new AppError(`Seat Category ${catId} not found or inactive`, 400, ERROR_CODES.VALIDATION_FAILED);
    }
  }

  // 3. Build the payload and check internally for overlaps in the payload itself
  const seatsToInsert = [];
  const coordsMap = new Set();
  const coordsToCheck = [];

  for (const row of rowsDef) {
    for (let i = row.startSeatNumber; i <= row.endSeatNumber; i++) {
      const coordKey = `${row.rowIdentifier}-${i}`;
      if (coordsMap.has(coordKey)) {
        throw new AppError(
          `Payload contains overlapping duplicate seat: ${coordKey}`,
          400,
          ERROR_CODES.VALIDATION_FAILED
        );
      }
      coordsMap.add(coordKey);
      
      seatsToInsert.push({
        hallId,
        seatCategoryId: row.seatCategoryId,
        rowIdentifier: row.rowIdentifier,
        seatNumber: i
      });
      coordsToCheck.push({ rowIdentifier: row.rowIdentifier, seatNumber: i });
    }
  }

  // 4. Verify against database to prevent collisions
  // chunking might be needed if payload is huge, but usually layouts are < 1000 seats
  // We can query in batches of 500 coordinates
  const chunkSize = 500;
  for (let i = 0; i < coordsToCheck.length; i += chunkSize) {
    const chunk = coordsToCheck.slice(i, i + chunkSize);
    const collision = await seatRepo.checkSeatCollisions(hallId, chunk);
    if (collision) {
      throw new AppError(
        `Collision detected: Seat ${collision.rowIdentifier}-${collision.seatNumber} already exists in this hall.`,
        409,
        ERROR_CODES.SEAT_COLLISION_DETECTED
      );
    }
  }

  // 5. Bulk insert
  const result = await seatRepo.bulkCreateSeats(seatsToInsert);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_BULK_GENERATED',
    entityType: 'Hall',
    entityId: hallId,
    details: { totalSeatsCreated: result.count }
  });

  return { totalInserted: result.count };
};

export const createSeat = async (hallId, data, adminId) => {
  const hall = await hallRepo.findHallById(hallId);
  if (!hall) throw new AppError('Hall not found', 404, ERROR_CODES.NOT_FOUND);

  const category = await categoryRepo.findCategoryById(data.seatCategoryId);
  if (!category) throw new AppError('Seat Category not found', 400, ERROR_CODES.VALIDATION_FAILED);

  const collision = await seatRepo.findSeatByCoordinates(hallId, data.rowIdentifier, data.seatNumber);
  if (collision) {
    throw new AppError(
      `Seat ${data.rowIdentifier}-${data.seatNumber} already exists`,
      409,
      ERROR_CODES.SEAT_COLLISION_DETECTED
    );
  }

  const newSeat = await seatRepo.createSeat({
    hallId,
    ...data
  });

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_CREATED',
    entityType: 'Seat',
    entityId: newSeat.id,
    details: { hallId, rowIdentifier: data.rowIdentifier, seatNumber: data.seatNumber }
  });

  return newSeat;
};

export const getSeatsByHallId = async (hallId, query) => {
  const hall = await hallRepo.findHallById(hallId);
  if (!hall) throw new AppError('Hall not found', 404, ERROR_CODES.NOT_FOUND);

  const page = parseInt(query.page, 10) || 1;
  let limit = parseInt(query.limit, 10) || 100;
  if (limit > 500) limit = 500;
  const skip = (page - 1) * limit;

  const where = {};
  if (query.rowIdentifier) {
    where.rowIdentifier = { contains: query.rowIdentifier, mode: 'insensitive' };
  }
  if (query.seatCategoryId) {
    where.seatCategoryId = query.seatCategoryId;
  }

  const orderBy = [
    { rowIdentifier: 'asc' },
    { seatNumber: 'asc' }
  ];

  const { seats, total } = await seatRepo.findSeatsByHallId(hallId, where, skip, limit, orderBy);

  return {
    data: seats,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const updateSeat = async (id, data, adminId) => {
  const seat = await seatRepo.findSeatById(id);
  if (!seat) throw new AppError('Seat not found', 404, ERROR_CODES.NOT_FOUND);

  // Future Rule: Check if mapped to ShowSeat before allowing changes to row/num

  if (data.seatCategoryId && data.seatCategoryId !== seat.seatCategoryId) {
    const category = await categoryRepo.findCategoryById(data.seatCategoryId);
    if (!category) throw new AppError('Seat Category not found', 400, ERROR_CODES.VALIDATION_FAILED);
  }

  const newRow = data.rowIdentifier || seat.rowIdentifier;
  const newNum = data.seatNumber || seat.seatNumber;

  if (newRow !== seat.rowIdentifier || newNum !== seat.seatNumber) {
    const collision = await seatRepo.findSeatByCoordinates(seat.hallId, newRow, newNum);
    if (collision && collision.id !== id) {
      throw new AppError(
        `Seat ${newRow}-${newNum} already exists in this hall.`,
        409,
        ERROR_CODES.SEAT_COLLISION_DETECTED
      );
    }
  }

  const updatedSeat = await seatRepo.updateSeat(id, data);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_UPDATED',
    entityType: 'Seat',
    entityId: id,
    details: { updatedFields: Object.keys(data) }
  });

  return updatedSeat;
};

export const deleteSeat = async (id, adminId) => {
  const seat = await seatRepo.findSeatById(id);
  if (!seat) throw new AppError('Seat not found', 404, ERROR_CODES.NOT_FOUND);

  // Future Rule Documented: Block deletion if linked to ShowSeat
  // TODO: Implement ShowSeat dependency check

  await seatRepo.deleteSeat(id);

  await logAuditAction({
    userId: adminId,
    action: 'SEAT_DELETED',
    entityType: 'Seat',
    entityId: id,
    details: { hallId: seat.hallId, rowIdentifier: seat.rowIdentifier, seatNumber: seat.seatNumber }
  });
};
