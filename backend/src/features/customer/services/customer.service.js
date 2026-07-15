import * as customerRepo from '../repositories/customer.repository.js';
import * as authRepo from '../../auth/repositories/auth.repository.js';
import * as emailService from '../../../shared/services/email.service.js';
import { hashPassword } from '../../../utils/password.util.js';
import { generateVerificationToken, verifyVerificationToken } from '../../../utils/jwt.util.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

export const registerCustomer = async (data) => {
  const existingEmail = await customerRepo.findCustomerByEmail(data.email);
  if (existingEmail) {
    throw new AppError('Email address is already in use', 409, ERROR_CODES.VALIDATION_FAILED);
  }

  if (data.phoneNumber) {
    const existingPhone = await customerRepo.findCustomerByPhone(data.phoneNumber);
    if (existingPhone) {
      throw new AppError('Phone number is already in use', 409, ERROR_CODES.VALIDATION_FAILED);
    }
  }

  const customerData = { ...data };
  if (!customerData.phoneNumber) {
    delete customerData.phoneNumber; // Don't save empty string
  }
  delete customerData.confirmPassword; // Already validated to match

  const passwordHash = await hashPassword(customerData.password);
  
  const newCustomer = await customerRepo.createCustomer({
    name: customerData.name,
    email: customerData.email,
    phoneNumber: customerData.phoneNumber,
    passwordHash: passwordHash,
    isVerified: false,
    isActive: true
  });

  const verificationToken = generateVerificationToken({ userId: newCustomer.id });

  await emailService.sendCustomerVerificationEmail(newCustomer.email, newCustomer.name, verificationToken);

  const safeUser = { ...newCustomer };
  delete safeUser.passwordHash;
  return safeUser;
};

export const verifyCustomerEmail = async (token) => {
  let decoded;
  try {
    decoded = verifyVerificationToken(token);
  } catch {
    throw new AppError('Invalid or expired verification token', 401, ERROR_CODES.TOKEN_EXPIRED);
  }

  const customer = await customerRepo.findCustomerById(decoded.userId, true);
  
  if (!customer) {
    throw new AppError('Customer account not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  if (customer.isVerified) {
    throw new AppError('Account is already verified', 400, ERROR_CODES.ACCOUNT_ALREADY_ACTIVATED);
  }

  await customerRepo.updateCustomer(customer.id, { isVerified: true });
};

export const resendVerificationEmail = async (email) => {
  const customer = await customerRepo.findCustomerByEmail(email);

  if (!customer) {
    // We throw generic error or specific error based on decision. We decided on explicit error.
    throw new AppError('User not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  if (customer.isVerified) {
    throw new AppError('Account is already verified', 400, ERROR_CODES.ACCOUNT_ALREADY_ACTIVATED);
  }

  const verificationToken = generateVerificationToken({ userId: customer.id });
  await emailService.sendCustomerVerificationEmail(customer.email, customer.name, verificationToken);
};

export const getCustomerProfile = async (id) => {
  const customer = await customerRepo.findCustomerById(id);
  if (!customer) {
    throw new AppError('Customer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const safeUser = { ...customer };
  delete safeUser.passwordHash;
  return safeUser;
};

export const updateCustomerProfile = async (id, data) => {
  const customer = await customerRepo.findCustomerById(id);
  if (!customer) {
    throw new AppError('Customer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const updated = await customerRepo.updateCustomer(id, data);
  const safeUser = { ...updated };
  delete safeUser.passwordHash;
  return safeUser;
};

export const deleteMyAccount = async (id) => {
  const customer = await customerRepo.findCustomerById(id);
  if (!customer) {
    throw new AppError('Customer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  // Revoke all refresh tokens
  await authRepo.deleteAllRefreshTokens(id);

  // Soft delete
  await customerRepo.softDeleteCustomer(id);
};
