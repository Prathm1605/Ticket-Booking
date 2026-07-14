import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

/**
 * Custom hook to manage event filters synchronized with URL query params.
 */
export const useEventFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse filters from URL
  const filters = useMemo(() => {
    return {
      search: searchParams.get('search') || '',
      genre: searchParams.get('genre') || '',
      language: searchParams.get('language') || '',
      certificate: searchParams.get('certificate') || '',
      sort: searchParams.get('sort') || 'date_asc',
      page: parseInt(searchParams.get('page') || '1', 10),
      limit: parseInt(searchParams.get('limit') || '12', 10),
    };
  }, [searchParams]);

  // Update a specific filter
  const setFilter = useCallback((key, value) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
      
      // If we change a filter (other than page), reset to page 1
      if (key !== 'page') {
        newParams.set('page', '1');
      }
      
      return newParams;
    });
  }, [setSearchParams]);

  // Reset all filters except pagination and sorting
  const clearFilters = useCallback(() => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.delete('search');
      newParams.delete('genre');
      newParams.delete('language');
      newParams.delete('certificate');
      newParams.set('page', '1');
      return newParams;
    });
  }, [setSearchParams]);

  return {
    filters,
    setFilter,
    clearFilters,
  };
};
