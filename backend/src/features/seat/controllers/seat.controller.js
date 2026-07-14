import * as seatService from '../services/seat.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const bulkCreateSeats = async (req, res, next) => {
  try {
    const result = await seatService.bulkCreateSeats(req.params.hallId, req.body.rows, req.user.userId);
    sendSuccess(res, 201, result);
  } catch (error) {
    next(error);
  }
};

export const createSeat = async (req, res, next) => {
  try {
    const seat = await seatService.createSeat(req.params.hallId, req.body, req.user.userId);
    sendSuccess(res, 201, { seat });
  } catch (error) {
    next(error);
  }
};

export const getSeatsByHallId = async (req, res, next) => {
  try {
    const result = await seatService.getSeatsByHallId(req.params.hallId, req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const updateSeat = async (req, res, next) => {
  try {
    const { rowIdentifier, seatNumber, seatCategoryId } = req.body;
    const updateData = {};
    if (rowIdentifier !== undefined) updateData.rowIdentifier = rowIdentifier;
    if (seatNumber !== undefined) updateData.seatNumber = seatNumber;
    if (seatCategoryId !== undefined) updateData.seatCategoryId = seatCategoryId;

    const seat = await seatService.updateSeat(req.params.id, updateData, req.user.userId);
    sendSuccess(res, 200, { seat });
  } catch (error) {
    next(error);
  }
};

export const deleteSeat = async (req, res, next) => {
  try {
    await seatService.deleteSeat(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Seat deleted successfully' });
  } catch (error) {
    next(error);
  }
};
