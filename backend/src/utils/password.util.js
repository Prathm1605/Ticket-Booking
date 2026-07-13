import bcrypt from 'bcryptjs';
import crypto from 'crypto';

/**
 * Utility functions for password hashing and validation.
 */

const SALT_ROUNDS = 10;

/**
 * Hashes a plain text password using bcrypt.
 * @param {string} password 
 * @returns {Promise<string>} hashed password
 */
export const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compares a plain text password with a hashed password.
 * @param {string} plainPassword 
 * @param {string} hashedPassword 
 * @returns {Promise<boolean>} true if match
 */
export const verifyPassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Generates a securely hashed version of a refresh token for DB storage.
 * Prevents raw tokens from being compromised in case of DB leak.
 * @param {string} token 
 * @returns {string} SHA-256 hashed token
 */
export const hashRefreshToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Generates a securely random string for a new refresh token.
 * @returns {string} 64-byte hex string
 */
export const generateRandomToken = () => {
  return crypto.randomBytes(64).toString('hex');
};
