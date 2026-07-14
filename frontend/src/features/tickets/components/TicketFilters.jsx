import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Box, TextField, InputAdornment, Tabs, Tab } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { TICKET_CATEGORY } from '../constants/ticket.constants';

export const TicketFilters = ({ onFilterChange }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const initialCategory = searchParams.get('category') || TICKET_CATEGORY.UPCOMING;
  const initialSearch = searchParams.get('search') || '';

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    // Sync with URL and notify parent
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (debouncedSearch) params.set('search', debouncedSearch);
    
    setSearchParams(params, { replace: true });
    
    onFilterChange({
      category,
      search: debouncedSearch
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, debouncedSearch, setSearchParams]); // Omit onFilterChange to prevent loops

  const handleCategoryChange = (event, newValue) => {
    setCategory(newValue);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        placeholder="Search by Event, Venue, or Reference..."
        value={search}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={category} 
          onChange={handleCategoryChange} 
          aria-label="ticket categories"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Upcoming" value={TICKET_CATEGORY.UPCOMING} />
          <Tab label="Today" value={TICKET_CATEGORY.TODAY} />
          <Tab label="Past" value={TICKET_CATEGORY.PAST} />
          <Tab label="Cancelled" value={TICKET_CATEGORY.CANCELLED} />
        </Tabs>
      </Box>
    </Box>
  );
};

TicketFilters.propTypes = {
  onFilterChange: PropTypes.func.isRequired,
};
