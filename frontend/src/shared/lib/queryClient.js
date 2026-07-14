import { QueryClient } from '@tanstack/react-query';

/**
 * Global React Query Client Configuration
 * Sets up caching strategies, stale times, and smart retry behavior.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is considered fresh for 1 minute
      staleTime: 60 * 1000,
      
      // Keep unused data in cache for 5 minutes
      gcTime: 5 * 60 * 1000,
      
      // Refetch on window focus
      refetchOnWindowFocus: true,
      
      // Retry strategy
      retry: (failureCount, error) => {
        // Stop retrying after 3 failures
        if (failureCount >= 3) return false;
        
        // Fast fail on specific client errors
        const noRetryStatuses = [400, 401, 403, 404];
        if (error.status && noRetryStatuses.includes(error.status)) {
          return false;
        }
        
        // Retry on network errors or 5xx server errors
        return true;
      },
      
      // Exponential backoff for retries
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      // Don't automatically retry mutations to prevent duplicate actions
      retry: false,
    },
  },
});
