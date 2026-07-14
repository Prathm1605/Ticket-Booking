import * as pricingService from '../services/show-pricing.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createPricing = async (req, res, next) => {
  try {
    const pricing = await pricingService.createPricing(req.body, req.user.userId);
    sendSuccess(res, 201, { pricing });
  } catch (error) {
    next(error);
  }
};

export const bulkCreatePricing = async (req, res, next) => {
  try {
    const result = await pricingService.bulkCreatePricing(req.body.pricings, req.user.userId);
    sendSuccess(res, 201, result);
  } catch (error) {
    next(error);
  }
};

export const getPricing = async (req, res, next) => {
  try {
    // Merge showId from params if accessed via nested route
    const query = { ...req.query };
    if (req.params.showId) {
      query.showId = req.params.showId;
    }
    
    const result = await pricingService.getShowPricing(query, req.user.userId);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getPricingById = async (req, res, next) => {
  try {
    const pricing = await pricingService.getPricingById(req.params.id, req.user.userId);
    sendSuccess(res, 200, { pricing });
  } catch (error) {
    next(error);
  }
};

export const updatePricing = async (req, res, next) => {
  try {
    const pricing = await pricingService.updatePricing(req.params.id, req.body.price, req.user.userId);
    sendSuccess(res, 200, { pricing });
  } catch (error) {
    next(error);
  }
};

export const deletePricing = async (req, res, next) => {
  try {
    await pricingService.deletePricing(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Show Pricing deleted successfully' });
  } catch (error) {
    next(error);
  }
};
