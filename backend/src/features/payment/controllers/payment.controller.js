import * as paymentService from '../services/payment.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const initiatePayment = async (req, res, next) => {
  try {
    const result = await paymentService.initiatePayment(req.user.userId, req.body.bookingId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const verifyWebhook = async (req, res, next) => {
  try {
    const result = await paymentService.verifyMockPayment(req.user.userId, req.body.bookingId, req.body);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getBookingConfirmation = async (req, res, next) => {
  try {
    const result = await paymentService.getBookingConfirmation(req.user.userId, req.params.bookingId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
