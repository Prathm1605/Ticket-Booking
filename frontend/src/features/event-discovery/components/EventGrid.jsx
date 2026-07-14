import React from 'react';
import PropTypes from 'prop-types';
import { Grid } from '@mui/material';
import { EventCard } from './EventCard';
import { EventCardSkeleton } from './EventCardSkeleton';
import { EmptyEvents } from './EmptyEvents';

export const EventGrid = ({ events, isLoading, hasActiveFilters, onClearFilters }) => {
  if (isLoading) {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={`skeleton-${index}`}>
            <EventCardSkeleton />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (!events || events.length === 0) {
    return (
      <EmptyEvents 
        hasActiveFilters={hasActiveFilters} 
        onClearFilters={onClearFilters} 
      />
    );
  }

  return (
    <Grid container spacing={3}>
      {events.map((event) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={event.id}>
          <EventCard event={event} />
        </Grid>
      ))}
    </Grid>
  );
};

EventGrid.propTypes = {
  events: PropTypes.array,
  isLoading: PropTypes.bool,
  hasActiveFilters: PropTypes.bool,
  onClearFilters: PropTypes.func,
};
