/**
 * API Utilities
 * Reusable helpers for query strings, multipart forms, and response unwrapping.
 */

/**
 * Unwraps the standardized backend response.
 * Expects backend format: { success: true, message: "...", data: { ... } }
 * @param {Object} responseData - The raw response.data from Axios
 * @returns {any} The inner data payload
 */
export const unwrapResponse = (responseData) => {
  if (responseData && typeof responseData === 'object' && 'data' in responseData) {
    return responseData.data;
  }
  return responseData;
};

/**
 * Builds a query string from an object of params.
 * Removes null, undefined, or empty string values.
 * @param {Object} params - The query parameters object
 * @returns {string} The constructed query string
 */
export const buildQueryString = (params) => {
  if (!params) return '';
  
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  
  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
};

/**
 * Serializes an object into FormData for multipart/form-data uploads.
 * Handles nested objects, arrays, and Files.
 * @param {Object} data - The object to serialize
 * @returns {FormData} The serialized FormData
 */
export const serializeFormData = (data) => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }
    
    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      value.forEach((item) => {
        formData.append(key, item);
      });
    } else if (typeof value === 'object') {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });
  
  return formData;
};

/**
 * Triggers a file download in the browser from a blob.
 * @param {Blob} blob - The file blob
 * @param {string} filename - The name to save the file as
 */
export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.parentNode.removeChild(link);
  window.URL.revokeObjectURL(url);
};
