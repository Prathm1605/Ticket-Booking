import * as eventService from '../services/event.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createEvent = async (req, res, next) => {
  try {
    const event = await eventService.createEvent(req.body, req.user.userId);
    sendSuccess(res, 201, { event });
  } catch (error) {
    next(error);
  }
};

export const updateEvent = async (req, res, next) => {
  try {
    // Explicit extraction to protect status and ID
    const { title, description, posterUrl, genre, durationMinutes, language, certificate } = req.body;
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (posterUrl !== undefined) updateData.posterUrl = posterUrl;
    if (genre !== undefined) updateData.genre = genre;
    if (durationMinutes !== undefined) updateData.durationMinutes = durationMinutes;
    if (language !== undefined) updateData.language = language;
    if (certificate !== undefined) updateData.certificate = certificate;

    const event = await eventService.updateEvent(req.params.id, updateData, req.user.userId);
    sendSuccess(res, 200, { event });
  } catch (error) {
    next(error);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const event = await eventService.updateStatus(req.params.id, req.body.status, req.user.userId);
    sendSuccess(res, 200, { event });
  } catch (error) {
    next(error);
  }
};

export const getPublicEvents = async (req, res, next) => {
  try {
    const result = await eventService.getPublicEvents(req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getOrganizerEvents = async (req, res, next) => {
  try {
    const result = await eventService.getOrganizerEvents(req.query, req.user.userId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (req, res, next) => {
  try {
    // Pass userRole and userId (if authenticated) to determine visibility rules
    const role = req.user ? req.user.role : 'GUEST';
    const userId = req.user ? req.user.userId : null;
    
    const event = await eventService.getEventById(req.params.id, role, userId);
    sendSuccess(res, 200, { event });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req, res, next) => {
  try {
    await eventService.deleteEvent(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Event deleted successfully' });
  } catch (error) {
    next(error);
  }
};
