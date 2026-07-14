import jwt from 'jsonwebtoken';

/**
 * Generates a short-lived Access Token.
 * @param {Object} payload - Data to encode (e.g., userId, role, email)
 * @returns {string} Signed JWT
 */
export const generateAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m'
  });
};

/**
 * Verifies an Access Token.
 * @param {string} token 
 * @returns {Object} Decoded payload
 */
export const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
};

/**
 * Generates an Activation Token for onboarding.
 * @param {Object} payload - Data to encode (e.g., userId)
 * @returns {string} Signed JWT
 */
export const generateActivationToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_ACTIVATION_SECRET, {
    expiresIn: process.env.JWT_ACTIVATION_EXPIRES_IN || '24h'
  });
};

/**
 * Verifies an Activation Token.
 * @param {string} token 
 * @returns {Object} Decoded payload
 */
export const verifyActivationToken = (token) => {
  return jwt.verify(token, process.env.JWT_ACTIVATION_SECRET);
};

/**
 * Generates an Email Verification Token for Customers.
 * @param {Object} payload 
 * @returns {string} Signed JWT
 */
export const generateVerificationToken = (payload) => {
  return jwt.sign(
    { ...payload, purpose: 'customer_verification' }, 
    process.env.JWT_VERIFICATION_SECRET, 
    { expiresIn: process.env.JWT_VERIFICATION_EXPIRES_IN || '1h' }
  );
};

/**
 * Verifies an Email Verification Token.
 * @param {string} token 
 * @returns {Object} Decoded payload
 */
export const verifyVerificationToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_VERIFICATION_SECRET);
  if (decoded.purpose !== 'customer_verification') {
    throw new Error('Invalid token purpose');
  }
  return decoded;
};

/**
 * Generates a Password Reset Token.
 * @param {Object} payload Includes userId, email, hashSnapshot
 * @returns {string} Signed JWT
 */
export const generatePasswordResetToken = (payload) => {
  return jwt.sign(
    { ...payload, purpose: 'password_reset' },
    process.env.JWT_PASSWORD_RESET_SECRET,
    { expiresIn: process.env.JWT_PASSWORD_RESET_EXPIRES_IN || '1h' }
  );
};

/**
 * Verifies a Password Reset Token.
 * @param {string} token 
 * @returns {Object} Decoded payload
 */
export const verifyPasswordResetToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_PASSWORD_RESET_SECRET);
  if (decoded.purpose !== 'password_reset') {
    throw new Error('Invalid token purpose');
  }
  return decoded;
};
