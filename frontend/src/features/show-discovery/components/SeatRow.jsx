import React, { memo } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import { SeatItem } from './SeatItem';

const SeatRowComponent = ({ rowLabel, seats }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
      <Typography 
        variant="body2" 
        fontWeight={700} 
        sx={{ 
          width: { xs: 30, sm: 40 }, 
          textAlign: 'right', 
          mr: 2,
          color: 'text.secondary'
        }}
      >
        {rowLabel}
      </Typography>
      
      <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 } }}>
        {seats.map((seat) => (
          <SeatItem key={seat.id} seat={seat} />
        ))}
      </Box>

      <Typography 
        variant="body2" 
        fontWeight={700} 
        sx={{ 
          width: { xs: 30, sm: 40 }, 
          textAlign: 'left', 
          ml: 2,
          color: 'text.secondary'
        }}
      >
        {rowLabel}
      </Typography>
    </Box>
  );
};

SeatRowComponent.propTypes = {
  rowLabel: PropTypes.string.isRequired,
  seats: PropTypes.array.isRequired,
};

export const SeatRow = memo(SeatRowComponent);
