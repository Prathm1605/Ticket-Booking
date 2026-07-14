import { useMutation } from '@tanstack/react-query';
// We will integrate a toast library in the future, for now we log or alert
// import { toast } from 'react-hot-toast';

/**
 * Standardized Mutation Handler
 * Wraps useMutation to provide consistent error handling and success notifications.
 * 
 * @param {Function} mutationFn - The API call function
 * @param {Object} options - React Query useMutation options
 * @returns {Object} React Query mutation object
 */
export const useMutationHandler = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,
    ...options,
    onSuccess: (data, variables, context) => {
      // If a success message is provided in options, display it
      if (options.successMessage) {
        // toast.success(options.successMessage);
        console.log('✅', options.successMessage);
      }
      
      // Call the original onSuccess if provided
      if (options.onSuccess) {
        options.onSuccess(data, variables, context);
      }
    },
    onError: (error, variables, context) => {
      // If an error message is explicitly disabled, skip it
      if (options.showErrorToast !== false) {
        // toast.error(error.message || 'An error occurred');
        console.error('❌', error.message || 'An error occurred');
      }
      
      // Call the original onError if provided
      if (options.onError) {
        options.onError(error, variables, context);
      }
    },
  });
};
