import * as showService from '../services/show.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createShow = async (req, res, next) => {
  try {
    const show = await showService.createShow(req.body, req.user.userId);
    sendSuccess(res, 201, { show });
  } catch (error) {
    next(error);
  }
};

export const updateShow = async (req, res, next) => {
  try {
    const show = await showService.updateShow(req.params.id, req.body, req.user.userId);
    sendSuccess(res, 200, { show });
  } catch (error) {
    next(error);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const show = await showService.updateStatus(req.params.id, req.body.status, req.user.userId);
    sendSuccess(res, 200, { show });
  } catch (error) {
    next(error);
  }
};

export const getShows = async (req, res, next) => {
  try {
    const result = await showService.getShows(req.query, req.user.userId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getShowById = async (req, res, next) => {
  try {
    const show = await showService.getShowById(req.params.id, req.user.userId);
    sendSuccess(res, 200, { show });
  } catch (error) {
    next(error);
  }
};

export const deleteShow = async (req, res, next) => {
  try {
    await showService.deleteShow(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Show deleted successfully' });
  } catch (error) {
    next(error);
  }
};
