import * as waitlistService from '../services/waitlist.service.js';
import { waitlistRegistrationSchema } from '../schemas/waitlist.schema.js';
import { sendSuccess } from '../../../shared/response.formatter.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const joinWaitlist = async (req, res, next) => {
  try {
    const parseResult = waitlistRegistrationSchema.safeParse(req.body);
    if (!parseResult.success) {
      throw new AppError(parseResult.error.errors[0].message, 400, ERROR_CODES.VALIDATION_ERROR);
    }

    const { showId, seatCategoryId } = parseResult.data;
    const waitlist = await waitlistService.registerWaitlist(req.user.id, showId, seatCategoryId);

    sendSuccess(res, 201, { waitlistId: waitlist.id });
  } catch (error) {
    next(error);
  }
};

export const getMyWaitlist = async (req, res, next) => {
  try {
    const data = await waitlistService.getMyWaitlist(req.user.id, req.query);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

export const leaveWaitlist = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new AppError('Waitlist ID is required', 400, ERROR_CODES.VALIDATION_ERROR);
    }

    const data = await waitlistService.removeWaitlist(req.user.id, id);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};
