import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import { SEAT_STATUS } from '../constants/seat.constants';
import { formatCurrency } from '../../../shared/utils/formatters';

export const SeatLegend = ({ categories }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center', mb: 4 }}>
      {/* State Legend */}
      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
        <LegendItem status={SEAT_STATUS.AVAILABLE} label="Available" />
        <LegendItem status={SEAT_STATUS.SELECTED} label="Selected" />
        <LegendItem status={SEAT_STATUS.BOOKED} label="Sold" />
      </Box>

      {/* Category Price Legend */}
      {categories && categories.length > 0 && (
        <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
          {categories.map(cat => (
            <Typography key={cat.name} variant="body2" color="text.secondary">
              <Box component="span" fontWeight={700} color="text.primary" mr={1}>
                {cat.name}:
              </Box>
              {formatCurrency(cat.price)}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
};

SeatLegend.propTypes = {
  categories: PropTypes.array,
};

const LegendItem = ({ status, label }) => {
  let bgcolor = 'background.paper';
  let borderColor = 'primary.main';
  
  if (status === SEAT_STATUS.SELECTED) {
    bgcolor = 'primary.main';
    borderColor = 'primary.dark';
  } else if (status === SEAT_STATUS.BOOKED || status === SEAT_STATUS.HELD) {
    bgcolor = 'action.disabledBackground';
    borderColor = 'transparent';
  } else if (status === SEAT_STATUS.DISABLED) {
    bgcolor = 'error.light';
    borderColor = 'transparent';
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box 
        sx={{ 
          width: 20, 
          height: 20, 
          bgcolor, 
          border: '1px solid', 
          borderColor,
          borderRadius: 0.5 
        }} 
      />
      <Typography variant="body2">{label}</Typography>
    </Box>
  );
};

LegendItem.propTypes = {
  status: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};
