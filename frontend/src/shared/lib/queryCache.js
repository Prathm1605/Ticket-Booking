import { queryClient } from './queryClient';
import { QUERY_KEYS } from '../api/queryKeys';

/**
 * Shared React Query Cache Utilities
 * Standardizes cache invalidation and cleanup across the app.
 */

export const clearAuthCache = () => {
  // Remove the current user from cache
  queryClient.removeQueries({ queryKey: [QUERY_KEYS.AUTH.ME] });
};

export const invalidateCurrentUser = () => {
  // Force a refetch of the current user
  queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.AUTH.ME] });
};

export const clearAllQueries = () => {
  // Clear the entire react query cache (useful on complete logout)
  queryClient.clear();
};
