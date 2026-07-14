import * as calendarService from '../services/calendar.service.js';
import { calendarParamsSchema } from '../schemas/calendar.schema.js';
import { sendSuccess } from '../../../shared/response.formatter.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

const validateBookingId = (req) => {
  const parseResult = calendarParamsSchema.safeParse(req.params);
  if (!parseResult.success) {
    throw new AppError(parseResult.error.errors[0].message, 400, ERROR_CODES.VALIDATION_ERROR);
  }
  return parseResult.data.bookingId;
};

export const getGoogleCalendarLink = async (req, res, next) => {
  try {
    const bookingId = validateBookingId(req);
    const url = await calendarService.generateGoogleCalendarLink(bookingId, req.user.id);
    sendSuccess(res, 200, { url });
  } catch (error) {
    next(error);
  }
};

export const downloadICS = async (req, res, next) => {
  try {
    const bookingId = validateBookingId(req);
    const { icsString, filename } = await calendarService.generateICSFile(bookingId, req.user.id);

    res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(icsString);
  } catch (error) {
    next(error);
  }
};
