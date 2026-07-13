import * as organizerService from '../services/organizer.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createOrganizer = async (req, res, next) => {
  try {
    const safeUser = await organizerService.createOrganizerAccount(req.body);
    sendSuccess(res, 201, safeUser);
  } catch (error) {
    next(error);
  }
};

export const activateOrganizer = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    await organizerService.activateOrganizerAccount(token, password);
    sendSuccess(res, 200, { message: 'Account activated successfully' });
  } catch (error) {
    next(error);
  }
};

export const getOrganizers = async (req, res, next) => {
  try {
    const { page, limit, search, status } = req.query;
    const result = await organizerService.getOrganizersList(page, limit, search, status);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getOrganizerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const organizer = await organizerService.getOrganizerById(id);
    sendSuccess(res, 200, { organizer });
  } catch (error) {
    next(error);
  }
};

export const updateOrganizer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedOrganizer = await organizerService.updateOrganizerProfile(id, req.body);
    sendSuccess(res, 200, { organizer: updatedOrganizer });
  } catch (error) {
    next(error);
  }
};

export const updateOrganizerStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    // req.user.userId comes from auth middleware
    await organizerService.updateOrganizerStatus(id, isActive, req.user.userId);
    sendSuccess(res, 200, { message: 'Status updated successfully' });
  } catch (error) {
    next(error);
  }
};

export const deleteOrganizer = async (req, res, next) => {
  try {
    const { id } = req.params;
    await organizerService.deleteOrganizer(id, req.user.userId);
    sendSuccess(res, 200, { message: 'Organizer deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const getMyProfile = async (req, res, next) => {
  try {
    const organizer = await organizerService.getOrganizerById(req.user.userId);
    sendSuccess(res, 200, { organizer });
  } catch (error) {
    next(error);
  }
};

export const updateMyProfile = async (req, res, next) => {
  try {
    const updatedOrganizer = await organizerService.updateOrganizerProfile(req.user.userId, req.body);
    sendSuccess(res, 200, { organizer: updatedOrganizer });
  } catch (error) {
    next(error);
  }
};
