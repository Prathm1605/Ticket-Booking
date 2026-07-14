import { useQuery } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { getAccessToken } from '../utils/auth-storage';

/**
 * Fetches the current user session from the backend.
 * Uses React Query to cache the result.
 */
export const useCurrentUser = (options = {}) => {
  return useQuery({
    queryKey: [QUERY_KEYS.AUTH.ME],
    queryFn: async () => {
      // Don't bother calling the API if we don't have an access token locally
      // Note: In an HttpOnly cookie setup, this check might need adjusting if the cookie is the only token.
      // Assuming we keep a short-lived access token in memory/storage.
      if (!getAccessToken()) {
        return null;
      }
      return await authService.getCurrentUser();
    },
    retry: false, // Fail fast if unauthorized
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};
