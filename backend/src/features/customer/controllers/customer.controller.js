import * as customerService from '../services/customer.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

export const registerCustomer = async (req, res, next) => {
  try {
    const safeUser = await customerService.registerCustomer(req.body);
    sendSuccess(res, 201, safeUser);
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;
    await customerService.verifyCustomerEmail(token);
    sendSuccess(res, 200, { message: 'Email verified successfully' });
  } catch (error) {
    next(error);
  }
};

export const resendVerification = async (req, res, next) => {
  try {
    const { email } = req.body;
    await customerService.resendVerificationEmail(email);
    sendSuccess(res, 200, { message: 'Verification email resent successfully' });
  } catch (error) {
    next(error);
  }
};

export const getMyProfile = async (req, res, next) => {
  try {
    const customer = await customerService.getCustomerProfile(req.user.userId);
    sendSuccess(res, 200, { customer });
  } catch (error) {
    next(error);
  }
};

export const updateMyProfile = async (req, res, next) => {
  try {
    const updatedCustomer = await customerService.updateCustomerProfile(req.user.userId, req.body);
    sendSuccess(res, 200, { customer: updatedCustomer });
  } catch (error) {
    next(error);
  }
};

export const deleteMyAccount = async (req, res, next) => {
  try {
    await customerService.deleteMyAccount(req.user.userId);
    sendSuccess(res, 200, { message: 'Account deleted successfully' });
  } catch (error) {
    next(error);
  }
};
