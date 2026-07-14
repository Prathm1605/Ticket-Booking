import * as showDiscoveryService from '../services/show-discovery.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const getShowDetails = async (req, res, next) => {
  try {
    const result = await showDiscoveryService.getShowDetails(req.params.showId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getSeatMap = async (req, res, next) => {
  try {
    const result = await showDiscoveryService.getSeatMap(req.params.showId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};
