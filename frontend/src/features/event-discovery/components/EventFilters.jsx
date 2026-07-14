import React from 'react';
import PropTypes from 'prop-types';
import { Box, FormControl, InputLabel, Select, MenuItem, Stack } from '@mui/material';
import { EVENT_SORT_OPTIONS, CERTIFICATES } from '../constants/event.constants';

const COMMON_GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Romance', 'Thriller', 'Animation', 'Documentary', 'Family', 'Music', 'Play', 'Standup'];
const COMMON_LANGUAGES = ['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Marathi', 'Gujarati', 'Bengali'];

export const EventFilters = ({ filters, onFilterChange }) => {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="genre-filter-label">Genre</InputLabel>
        <Select
          labelId="genre-filter-label"
          value={filters.genre || ''}
          label="Genre"
          onChange={(e) => onFilterChange('genre', e.target.value)}
        >
          <MenuItem value=""><em>All Genres</em></MenuItem>
          {COMMON_GENRES.map((g) => (
            <MenuItem key={g} value={g}>{g}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="language-filter-label">Language</InputLabel>
        <Select
          labelId="language-filter-label"
          value={filters.language || ''}
          label="Language"
          onChange={(e) => onFilterChange('language', e.target.value)}
        >
          <MenuItem value=""><em>All Languages</em></MenuItem>
          {COMMON_LANGUAGES.map((l) => (
            <MenuItem key={l} value={l}>{l}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="certificate-filter-label">Certificate</InputLabel>
        <Select
          labelId="certificate-filter-label"
          value={filters.certificate || ''}
          label="Certificate"
          onChange={(e) => onFilterChange('certificate', e.target.value)}
        >
          <MenuItem value=""><em>All Ratings</em></MenuItem>
          {Object.values(CERTIFICATES).map((c) => (
            <MenuItem key={c} value={c}>{c}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box sx={{ flexGrow: 1 }} />

      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel id="sort-filter-label">Sort By</InputLabel>
        <Select
          labelId="sort-filter-label"
          value={filters.sort || 'date_asc'}
          label="Sort By"
          onChange={(e) => onFilterChange('sort', e.target.value)}
        >
          {EVENT_SORT_OPTIONS.map((s) => (
            <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};

EventFilters.propTypes = {
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};
