import { ERROR_CODES } from '../constants/error.constants.js';

/**
 * Middleware to validate request body/params/query against a Zod schema.
 * @param {import('zod').ZodSchema} schema 
 */
export const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      // Parse throws an error if validation fails
      schema.parse(req.body);
      next();
    } catch (error) {
      // ZodError
      res.status(400).json({
        success: false,
        error: {
          code: ERROR_CODES.VALIDATION_FAILED,
          message: 'Invalid request data',
          details: error.errors
        }
      });
    }
  };
};
