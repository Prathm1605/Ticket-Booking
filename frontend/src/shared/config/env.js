/**
 * Environment Validation
 * Validates the existence of variables on startup.
 */

const requiredEnvVars = [
  'VITE_API_BASE_URL',
  'VITE_API_TIMEOUT'
];

/**
 * Validates environment variables and throws an error if any required variables are missing.
 */
export const validateEnv = () => {
  const missingVars = requiredEnvVars.filter(
    (envVar) => !import.meta.env[envVar]
  );

  if (missingVars.length > 0) {
    throw new Error(
      `[Env Validation] Missing required environment variables: ${missingVars.join(', ')}`
    );
  }
};

// Also export the validated config object for safe consumption
export const config = {
  apiUrl: import.meta.env.VITE_API_BASE_URL,
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT) || 30000,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};
