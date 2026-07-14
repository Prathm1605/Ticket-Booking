import * as showSeatService from '../services/show-seat.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const generateShowSeats = async (req, res, next) => {
  try {
    const result = await showSeatService.generateShowSeats(req.params.showId, req.user.userId);
    sendSuccess(res, 201, result);
  } catch (error) {
    next(error);
  }
};

export const getShowSeats = async (req, res, next) => {
  try {
    const result = await showSeatService.getShowSeats(req.params.showId, req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const bulkUpdateStatus = async (req, res, next) => {
  try {
    const result = await showSeatService.bulkUpdateStatus(
      req.params.showId,
      req.body.showSeatIds,
      req.body.status,
      req.user.userId
    );
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
