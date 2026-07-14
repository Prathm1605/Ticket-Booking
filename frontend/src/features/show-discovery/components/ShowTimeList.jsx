import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button, Paper, Chip } from '@mui/material';
import { formatCurrency } from '../../../shared/utils/formatters';

export const ShowTimeList = ({ shows, onSelectShow }) => {
  if (!shows || shows.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center', bgcolor: 'background.default' }}>
        <Typography variant="body1" color="text.secondary">
          No shows available for this date.
        </Typography>
      </Paper>
    );
  }

  // Group shows by venue
  const venuesMap = shows.reduce((acc, show) => {
    if (!acc[show.venueId]) {
      acc[show.venueId] = {
        name: show.venueName,
        city: show.venueCity,
        shows: []
      };
    }
    acc[show.venueId].shows.push(show);
    return acc;
  }, {});

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {Object.values(venuesMap).map((venue, idx) => (
        <Paper key={idx} sx={{ p: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                {venue.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {venue.city}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {venue.shows.map((show) => {
              const timeString = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date(show.startTime));
              const isFastFilling = show.availableSeats > 0 && show.availableSeats < 20;
              const isSoldOut = show.availableSeats === 0;

              return (
                <Button
                  key={show.id}
                  variant="outlined"
                  disabled={isSoldOut}
                  onClick={() => onSelectShow(show.id)}
                  sx={{
                    flexDirection: 'column',
                    p: 1.5,
                    minWidth: 120,
                    borderColor: isFastFilling ? 'warning.main' : 'divider',
                    color: isFastFilling ? 'warning.main' : 'text.primary',
                    '&:hover': {
                      borderColor: 'primary.main',
                      bgcolor: 'action.hover'
                    }
                  }}
                >
                  <Typography variant="h6" fontWeight={600} sx={{ lineHeight: 1, mb: 1 }}>
                    {timeString}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Typography variant="caption">
                      {show.format}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatCurrency(show.startingPrice)}
                    </Typography>
                  </Box>
                  {isFastFilling && (
                    <Chip label="Fast Filling" size="small" color="warning" sx={{ height: 20, fontSize: '0.65rem', mt: 1 }} />
                  )}
                  {isSoldOut && (
                    <Chip label="Sold Out" size="small" sx={{ height: 20, fontSize: '0.65rem', mt: 1 }} />
                  )}
                </Button>
              );
            })}
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

ShowTimeList.propTypes = {
  shows: PropTypes.array,
  onSelectShow: PropTypes.func.isRequired,
};
