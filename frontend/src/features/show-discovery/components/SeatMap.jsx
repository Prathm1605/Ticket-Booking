import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';
import { SeatRow } from './SeatRow';
import { groupByRow, sortRows, sortSeats } from '../utils/seat.utils';

export const SeatMap = ({ layout }) => {
  if (!layout || !layout.seats || layout.seats.length === 0) return null;

  const rowGroups = groupByRow(layout.seats);
  const sortedRowLabels = sortRows(Object.keys(rowGroups));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {sortedRowLabels.map((rowLabel) => {
        const sortedSeats = sortSeats(rowGroups[rowLabel]);
        return (
          <SeatRow 
            key={rowLabel} 
            rowLabel={rowLabel} 
            seats={sortedSeats} 
          />
        );
      })}
    </Box>
  );
};

SeatMap.propTypes = {
  layout: PropTypes.shape({
    seats: PropTypes.array.isRequired,
  }).isRequired,
};
