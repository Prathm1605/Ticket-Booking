import crypto from 'crypto';
import * as organizerRepo from '../repositories/organizer.repository.js';
import * as emailService from '../../../shared/services/email.service.js';
import { hashPassword } from '../../../utils/password.util.js';
import { generateActivationToken, verifyActivationToken } from '../../../utils/jwt.util.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';

/**
 * Service layer for Organizer Onboarding and Management.
 */

export const createOrganizerAccount = async (data) => {
  // Check global email uniqueness
  const existingUser = await organizerRepo.findOrganizerByEmail(data.email);
  if (existingUser) {
    throw new AppError('Email address is already in use', 409, ERROR_CODES.VALIDATION_FAILED);
  }

  // Generate an ultra-secure temporary password (never logged or returned)
  const rawTempPassword = crypto.randomBytes(32).toString('hex');
  const tempPasswordHash = await hashPassword(rawTempPassword);

  const organizerData = {
    ...data,
    passwordHash: tempPasswordHash,
    isVerified: false,
    isActive: true
  };

  const newOrganizer = await organizerRepo.createOrganizer(organizerData);

  // Generate stateless activation token
  const activationToken = generateActivationToken({ userId: newOrganizer.id });

  // Dispatch mock email
  await emailService.sendOrganizerActivationEmail(newOrganizer.email, newOrganizer.name, activationToken);

  const safeUser = { ...newOrganizer };
  delete safeUser.passwordHash;
  return safeUser;
};

export const activateOrganizerAccount = async (token, newPassword) => {
  let decoded;
  try {
    decoded = verifyActivationToken(token);
  } catch {
    throw new AppError('Invalid or expired activation token', 401, ERROR_CODES.TOKEN_EXPIRED);
  }

  const organizer = await organizerRepo.findOrganizerById(decoded.userId, true);
  
  if (!organizer) {
    throw new AppError('Organizer account not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  if (organizer.isVerified) {
    throw new AppError('Account is already activated', 400, ERROR_CODES.ACCOUNT_ALREADY_ACTIVATED);
  }

  const newPasswordHash = await hashPassword(newPassword);

  await organizerRepo.updateOrganizer(organizer.id, {
    passwordHash: newPasswordHash,
    isVerified: true
  });
};

export const getOrganizersList = async (page, limit, search, status) => {
  const skip = (page - 1) * limit;
  const filters = {};

  if (status === 'active') filters.isActive = true;
  if (status === 'inactive') filters.isActive = false;
  
  if (search) {
    filters.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { phoneNumber: { contains: search, mode: 'insensitive' } }
    ];
  }

  const [organizers, total] = await Promise.all([
    organizerRepo.findOrganizers(filters, skip, limit),
    organizerRepo.countOrganizers(filters)
  ]);

  const safeOrganizers = organizers.map((org) => {
    const safeUser = { ...org };
    delete safeUser.passwordHash;
    return safeUser;
  });

  return {
    data: safeOrganizers,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getOrganizerById = async (id) => {
  const organizer = await organizerRepo.findOrganizerById(id);
  if (!organizer) {
    throw new AppError('Organizer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const safeUser = { ...organizer };
  delete safeUser.passwordHash;
  return safeUser;
};

export const updateOrganizerProfile = async (id, data) => {
  const organizer = await organizerRepo.findOrganizerById(id);
  if (!organizer) {
    throw new AppError('Organizer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  const updated = await organizerRepo.updateOrganizer(id, data);
  const safeUser = { ...updated };
  delete safeUser.passwordHash;
  return safeUser;
};

export const updateOrganizerStatus = async (id, isActive, requestorId) => {
  if (id === requestorId) {
    throw new AppError('You cannot alter your own account status', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  const organizer = await organizerRepo.findOrganizerById(id);
  if (!organizer) {
    throw new AppError('Organizer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  await organizerRepo.updateOrganizer(id, { isActive });
};

export const deleteOrganizer = async (id, requestorId) => {
  if (id === requestorId) {
    throw new AppError('You cannot delete your own account', 403, ERROR_CODES.FORBIDDEN_ACTION);
  }

  const organizer = await organizerRepo.findOrganizerById(id);
  if (!organizer) {
    throw new AppError('Organizer not found', 404, ERROR_CODES.USER_NOT_FOUND);
  }

  await organizerRepo.softDeleteOrganizer(id);
};
