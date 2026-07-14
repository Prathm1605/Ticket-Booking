import * as ticketService from '../services/ticket.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';
import logger from '../../../config/logger.config.js';

export const getMyTickets = async (req, res, next) => {
  try {
    const result = await ticketService.getMyTickets(req.user.userId, req.query);
    
    logger.info('TICKET_LIST_VIEWED', { userId: req.user.userId });
    
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getTicketDetails = async (req, res, next) => {
  try {
    const result = await ticketService.getTicketDetails(req.user.userId, req.params.bookingId);
    
    logger.info('TICKET_VIEWED', { userId: req.user.userId, bookingId: req.params.bookingId });
    
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
