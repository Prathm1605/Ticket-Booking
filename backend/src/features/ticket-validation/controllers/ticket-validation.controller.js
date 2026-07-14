import * as validationService from '../services/ticket-validation.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';
import logger from '../../../config/logger.config.js';

export const validateTicket = async (req, res, next) => {
  try {
    const result = await validationService.validateTicket(req.user.userId, req.body.qrToken);
    
    if (!result.valid) {
      logger.info('INVALID_TICKET_SCAN', { 
        validatorId: req.user.userId, 
        reason: result.reason,
        ip: req.ip
      });
      // Return 200 OK with valid: false payload for the scanner hardware as per plan
      return sendSuccess(res, 200, result);
    }
    
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getValidationHistory = async (req, res, next) => {
  try {
    const result = await validationService.getValidationHistory(req.params.bookingId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
