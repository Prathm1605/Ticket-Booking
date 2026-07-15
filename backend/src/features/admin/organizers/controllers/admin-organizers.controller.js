import * as adminOrganizersService from '../services/admin-organizers.service.js';
import { sendSuccess } from '../../../../shared/response.formatter.js';

export const getOrganizers = async (req, res, next) => {
  try {
    const { page, limit, search, status, sortBy, sortOrder } = req.query;
    
    const result = await adminOrganizersService.getOrganizers({
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
      search,
      status,
      sortBy: sortBy || 'createdAt',
      sortOrder: sortOrder || 'desc',
    });

    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getOrganizerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const organizer = await adminOrganizersService.getOrganizerById(id);
    
    sendSuccess(res, 200, { organizer });
  } catch (error) {
    next(error);
  }
};

export const updateOrganizerStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    
    const organizer = await adminOrganizersService.updateOrganizerStatus(id, isActive, req.user.userId);
    
    sendSuccess(res, 200, { organizer, message: `Organizer successfully ${isActive ? 'activated' : 'suspended'}.` });
  } catch (error) {
    next(error);
  }
};

export const deleteOrganizer = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    await adminOrganizersService.deleteOrganizer(id, req.user.userId);
    
    sendSuccess(res, 200, { message: 'Organizer successfully soft-deleted.' });
  } catch (error) {
    next(error);
  }
};
