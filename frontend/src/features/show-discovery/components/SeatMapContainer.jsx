import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';

/**
 * Wrapper for the Seat Map that handles horizontal scrolling and scaling
 */
export const SeatMapContainer = ({ children }) => {
  return (
    <Box 
      sx={{ 
        width: '100%', 
        overflowX: 'auto', 
        pb: 4,
        px: 2,
        display: 'flex',
        justifyContent: { xs: 'flex-start', lg: 'center' },
        '&::-webkit-scrollbar': { height: 8 },
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'action.disabled', borderRadius: 4 },
      }}
    >
      <Box sx={{ minWidth: 'min-content' }}>
        {children}
      </Box>
    </Box>
  );
};

SeatMapContainer.propTypes = {
  children: PropTypes.node.isRequired,
};
