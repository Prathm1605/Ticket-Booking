import * as hallService from '../services/hall.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createHall = async (req, res, next) => {
  try {
    const hall = await hallService.createHall(req.body, req.user.userId);
    sendSuccess(res, 201, { hall });
  } catch (error) {
    next(error);
  }
};

export const getHalls = async (req, res, next) => {
  try {
    const result = await hallService.getHalls(req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getHallById = async (req, res, next) => {
  try {
    const hall = await hallService.getHallById(req.params.id);
    sendSuccess(res, 200, { hall });
  } catch (error) {
    next(error);
  }
};

export const updateHall = async (req, res, next) => {
  try {
    const hall = await hallService.updateHall(req.params.id, req.body, req.user.userId);
    sendSuccess(res, 200, { hall });
  } catch (error) {
    next(error);
  }
};

export const updateHallStatus = async (req, res, next) => {
  try {
    const hall = await hallService.updateHallStatus(req.params.id, req.body.isActive, req.user.userId);
    sendSuccess(res, 200, { hall });
  } catch (error) {
    next(error);
  }
};

export const deleteHall = async (req, res, next) => {
  try {
    await hallService.deleteHall(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Hall deleted successfully' });
  } catch (error) {
    next(error);
  }
};
