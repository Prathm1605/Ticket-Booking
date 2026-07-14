import * as eventRepo from '../repositories/event.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const createEvent = async (data, organizerId) => {
  // Prevent duplicate title for same organizer
  const existing = await eventRepo.findEventByTitleAndOrganizer(data.title, organizerId);
  if (existing) {
    throw new AppError('You already have an active event with this title.', 409, ERROR_CODES.DUPLICATE_EVENT_TITLE);
  }

  const newEvent = await eventRepo.createEvent({
    ...data,
    organizerId,
    status: 'DRAFT'
  });

  await logAuditAction({
    userId: organizerId,
    action: 'EVENT_CREATED',
    entityType: 'Event',
    entityId: newEvent.id,
    details: { title: newEvent.title }
  });

  return newEvent;
};

export const updateEvent = async (id, data, organizerId) => {
  const event = await eventRepo.findEventByIdAndOrganizer(id, organizerId);
  if (!event) {
    throw new AppError('Event not found or you do not have permission', 404, ERROR_CODES.EVENT_NOT_FOUND);
  }

  if (event.status === 'ARCHIVED') {
    throw new AppError('Archived events cannot be modified', 400, ERROR_CODES.INVALID_EVENT_STATUS);
  }

  if (data.title && data.title !== event.title) {
    const existing = await eventRepo.findEventByTitleAndOrganizer(data.title, organizerId);
    if (existing && existing.id !== id) {
      throw new AppError('You already have an active event with this title.', 409, ERROR_CODES.DUPLICATE_EVENT_TITLE);
    }
  }

  const updatedEvent = await eventRepo.updateEvent(id, data);

  await logAuditAction({
    userId: organizerId,
    action: 'EVENT_UPDATED',
    entityType: 'Event',
    entityId: id,
    details: { updatedFields: Object.keys(data) }
  });

  return updatedEvent;
};

export const updateStatus = async (id, newStatus, organizerId) => {
  const event = await eventRepo.findEventByIdAndOrganizer(id, organizerId);
  if (!event) {
    throw new AppError('Event not found or you do not have permission', 404, ERROR_CODES.EVENT_NOT_FOUND);
  }

  // Handle Allowed Transitions
  if (event.status === 'ARCHIVED') {
    throw new AppError('Archived events cannot be changed to Draft or Published', 400, ERROR_CODES.INVALID_EVENT_STATUS);
  }

  if (event.status === 'DRAFT' && newStatus === 'ARCHIVED') {
    throw new AppError('Draft events must be published before being archived (or you can just delete the draft)', 400, ERROR_CODES.INVALID_EVENT_STATUS);
  }

  // Publish Validation
  if (newStatus === 'PUBLISHED') {
    const isComplete = event.title && 
                       event.durationMinutes && 
                       event.posterUrl && 
                       event.description && 
                       event.genre && 
                       event.language && 
                       event.certificate;
    if (!isComplete) {
      throw new AppError(
        'Cannot publish incomplete event. Title, duration, poster, description, genre, language, and certificate are required.',
        400,
        ERROR_CODES.INCOMPLETE_EVENT_METADATA
      );
    }
  }

  if (newStatus === 'ARCHIVED') {
    // Documented Dependency: Prevent archiving if active Shows exist
    // TODO: Verify against active shows in future module
  }

  const updatedEvent = await eventRepo.updateStatus(id, newStatus);

  await logAuditAction({
    userId: organizerId,
    action: 'EVENT_STATUS_CHANGED',
    entityType: 'Event',
    entityId: id,
    details: { oldStatus: event.status, newStatus }
  });

  return updatedEvent;
};

export const getPublicEvents = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Strict public filter
  const where = { status: 'PUBLISHED' };

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
      { genre: { contains: query.search, mode: 'insensitive' } },
      { language: { contains: query.search, mode: 'insensitive' } },
      { certificate: { contains: query.search, mode: 'insensitive' } }
    ];
  }

  const allowedSortFields = ['title', 'genre', 'durationMinutes', 'createdAt', 'updatedAt'];
  const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  const orderBy = { [sortBy]: sortOrder };

  const { data, total } = await eventRepo.findEvents(where, skip, limit, orderBy);

  return {
    data,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const getOrganizerEvents = async (query, organizerId) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const where = { organizerId };

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
      { genre: { contains: query.search, mode: 'insensitive' } },
      { language: { contains: query.search, mode: 'insensitive' } },
      { certificate: { contains: query.search, mode: 'insensitive' } }
    ];
  }

  if (query.status) {
    where.status = query.status;
  }

  const allowedSortFields = ['title', 'genre', 'durationMinutes', 'createdAt', 'updatedAt'];
  const sortBy = allowedSortFields.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  const orderBy = { [sortBy]: sortOrder };

  const { data, total } = await eventRepo.findEvents(where, skip, limit, orderBy);

  return {
    data,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const getEventById = async (id, userRole, organizerId) => {
  let event;
  
  if (userRole === 'ORGANIZER') {
    // Organizer can view their own event in any status
    event = await eventRepo.findEventByIdAndOrganizer(id, organizerId);
  } else {
    // Anyone else (or unauthenticated depending on route setup) can only view if PUBLISHED
    event = await eventRepo.findEventById(id);
    if (event && event.status !== 'PUBLISHED') {
      event = null; // Hide non-published events from public
    }
  }

  if (!event) {
    throw new AppError('Event not found', 404, ERROR_CODES.EVENT_NOT_FOUND);
  }

  return event;
};

export const deleteEvent = async (id, organizerId) => {
  const event = await eventRepo.findEventByIdAndOrganizer(id, organizerId);
  if (!event) {
    throw new AppError('Event not found or you do not have permission', 404, ERROR_CODES.EVENT_NOT_FOUND);
  }

  // Documented Dependency: Prevent deletion if dependent entities exist
  // TODO: Implement dependency blocks for Shows, Bookings, Waitlists, Notifications

  await eventRepo.softDeleteEvent(id);

  await logAuditAction({
    userId: organizerId,
    action: 'EVENT_DELETED',
    entityType: 'Event',
    entityId: id,
    details: { title: event.title }
  });
};
