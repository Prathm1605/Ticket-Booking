import * as bookingService from '../services/booking.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const holdSeats = async (req, res, next) => {
  try {
    const result = await bookingService.holdSeats(req.user.userId, req.body.showId, req.body.seatIds);
    sendSuccess(res, 201, result);
  } catch (error) {
    next(error);
  }
};

export const releaseSeats = async (req, res, next) => {
  try {
    const result = await bookingService.releaseSeats(req.user.userId, req.body.showId, req.body.seatIds);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getMyHolds = async (req, res, next) => {
  try {
    const result = await bookingService.getMyHolds(req.user.userId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const createBooking = async (req, res, next) => {
  try {
    const result = await bookingService.createBooking(req.user.userId, req.body.showId, req.body.seatIds);
    sendSuccess(res, 201, result);
  } catch (error) {
    next(error);
  }
};

export const getBookingDetails = async (req, res, next) => {
  try {
    const result = await bookingService.getBookingDetails(req.user.userId, req.params.id);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getMyBookings = async (req, res, next) => {
  try {
    const result = await bookingService.getMyBookings(req.user.userId, req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const result = await bookingService.cancelBooking(req.user.userId, req.params.bookingId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
