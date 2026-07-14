import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button } from '@mui/material';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import SearchOffIcon from '@mui/icons-material/SearchOff';

export const EmptyEvents = ({ hasActiveFilters, onClearFilters }) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        py: 10,
        px: 3,
        textAlign: 'center',
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px dashed',
        borderColor: 'divider',
      }}
    >
      {hasActiveFilters ? (
        <>
          <SearchOffIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom fontWeight={600}>
            No events found matching your criteria
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 400 }}>
            We couldn&apos;t find any events that match your current search and filter settings. Try adjusting them or clear all filters.
          </Typography>
          {onClearFilters && (
            <Button variant="outlined" onClick={onClearFilters}>
              Clear All Filters
            </Button>
          )}
        </>
      ) : (
        <>
          <EventBusyIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" gutterBottom fontWeight={600}>
            No events available right now
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400 }}>
            Check back later! We&apos;re always adding new and exciting events.
          </Typography>
        </>
      )}
    </Box>
  );
};

EmptyEvents.propTypes = {
  hasActiveFilters: PropTypes.bool,
  onClearFilters: PropTypes.func,
};
