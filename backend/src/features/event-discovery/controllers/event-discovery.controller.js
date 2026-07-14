import * as discoveryService from '../services/event-discovery.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const getEvents = async (req, res, next) => {
  try {
    const result = await discoveryService.getEvents(req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getFeaturedEvents = async (req, res, next) => {
  try {
    const result = await discoveryService.getFeaturedEvents();
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getEventDetails = async (req, res, next) => {
  try {
    const result = await discoveryService.getEventDetails(req.params.id, req.query);
    sendSuccess(res, 200, result.data);
  } catch (error) {
    next(error);
  }
};
