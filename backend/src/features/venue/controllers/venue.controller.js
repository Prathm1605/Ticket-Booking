import * as venueService from '../services/venue.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const createVenue = async (req, res, next) => {
  try {
    const venue = await venueService.createVenue(req.body, req.user.userId);
    sendSuccess(res, 201, { venue });
  } catch (error) {
    next(error);
  }
};

export const getVenues = async (req, res, next) => {
  try {
    const result = await venueService.getVenues(req.query);
    sendSuccess(res, 200, result);
  } catch (error) {
    next(error);
  }
};

export const getVenueById = async (req, res, next) => {
  try {
    const venue = await venueService.getVenueById(req.params.id);
    sendSuccess(res, 200, { venue });
  } catch (error) {
    next(error);
  }
};

export const updateVenue = async (req, res, next) => {
  try {
    const venue = await venueService.updateVenue(req.params.id, req.body, req.user.userId);
    sendSuccess(res, 200, { venue });
  } catch (error) {
    next(error);
  }
};

export const updateVenueStatus = async (req, res, next) => {
  try {
    const venue = await venueService.updateVenueStatus(req.params.id, req.body.isActive, req.user.userId);
    sendSuccess(res, 200, { venue });
  } catch (error) {
    next(error);
  }
};

export const deleteVenue = async (req, res, next) => {
  try {
    await venueService.deleteVenue(req.params.id, req.user.userId);
    sendSuccess(res, 200, { message: 'Venue deleted successfully' });
  } catch (error) {
    next(error);
  }
};
