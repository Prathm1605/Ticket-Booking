import * as dashboardService from '../services/dashboard.service.js';
import { reportQuerySchema } from '../schemas/dashboard.schema.js';
import { sendSuccess } from '../../../shared/response.formatter.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const getAdminDashboard = async (req, res, next) => {
  try {
    const data = await dashboardService.getAdminDashboard(req.user.id);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

export const getOrganizerDashboard = async (req, res, next) => {
  try {
    const data = await dashboardService.getOrganizerDashboard(req.user.id);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

const validateReportQuery = (req) => {
  const parseResult = reportQuerySchema.safeParse(req.query);
  if (!parseResult.success) {
    throw new AppError(
      parseResult.error.errors[0].message,
      400,
      ERROR_CODES.INVALID_REPORT_FILTER
    );
  }
  return parseResult.data;
};

export const getRevenueReport = async (req, res, next) => {
  try {
    const filters = validateReportQuery(req);
    const data = await dashboardService.getRevenueReport(req.user.id, req.user.role, filters);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

export const getBookingReport = async (req, res, next) => {
  try {
    const filters = validateReportQuery(req);
    const data = await dashboardService.getBookingReport(req.user.id, req.user.role, filters);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

export const getEventReport = async (req, res, next) => {
  try {
    const filters = validateReportQuery(req);
    const data = await dashboardService.getEventReport(req.user.id, req.user.role, filters);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};

export const getShowReport = async (req, res, next) => {
  try {
    const filters = validateReportQuery(req);
    const data = await dashboardService.getShowReport(req.user.id, req.user.role, filters);
    sendSuccess(res, 200, data);
  } catch (error) {
    next(error);
  }
};
