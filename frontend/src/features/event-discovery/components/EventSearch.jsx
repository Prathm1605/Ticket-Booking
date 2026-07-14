import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useDebounce } from '../../../shared/hooks/useDebounce';

export const EventSearch = ({ initialValue = '', onSearch }) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  // Sync internal state if initialValue changes from URL (e.g. back button)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearchTerm(initialValue);
  }, [initialValue]);

  // Trigger search when debounced value changes
  useEffect(() => {
    // Only call if it's actually different from initialValue, or if they both are empty
    // Actually, we just trust the debounced search to call onSearch if it changed.
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search for events, movies, plays..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="action" />
          </InputAdornment>
        ),
        endAdornment: searchTerm ? (
          <InputAdornment position="end">
            <IconButton onClick={handleClear} edge="end" size="small">
              <ClearIcon />
            </IconButton>
          </InputAdornment>
        ) : null,
        sx: { borderRadius: 2, bgcolor: 'background.paper' }
      }}
    />
  );
};

EventSearch.propTypes = {
  initialValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
};
