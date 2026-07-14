/**
 * API Constants
 * Shared generic headers, content-types, and pagination thresholds.
 */

export const API_VERSION = 'v1';

export const CONTENT_TYPES = {
  JSON: 'application/json',
  MULTIPART: 'multipart/form-data',
  URL_ENCODED: 'application/x-www-form-urlencoded',
};

export const DEFAULT_HEADERS = {
  'Content-Type': CONTENT_TYPES.JSON,
  'Accept': CONTENT_TYPES.JSON,
};

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
};

export const TIMEOUTS = {
  DEFAULT: 30000,
  UPLOAD: 60000,
};
