import * as adminUsersService from '../services/admin-users.service.js';
import { sendSuccess } from '../../../../shared/response.formatter.js';

export const getUsers = async (req, res, next) => {
  try {
    const { page, limit, search, role, status, sortBy, sortOrder } = req.query;
    
    const result = await adminUsersService.getUsers({
      page: parseInt(page, 10) || 1,
      limit: parseInt(limit, 10) || 10,
      search,
      role,
      status,
      sortBy: sortBy || 'createdAt',
      sortOrder: sortOrder || 'desc',
    });

    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await adminUsersService.getUserById(id);
    
    sendSuccess(res, 200, { user });
  } catch (error) {
    next(error);
  }
};

export const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body; // true for activate, false for suspend
    
    const user = await adminUsersService.updateUserStatus(id, isActive, req.user.userId);
    
    sendSuccess(res, 200, { user, message: `User successfully ${isActive ? 'activated' : 'suspended'}.` });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    await adminUsersService.deleteUser(id, req.user.userId);
    
    sendSuccess(res, 200, { message: 'User successfully soft-deleted.' });
  } catch (error) {
    next(error);
  }
};
